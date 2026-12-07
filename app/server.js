const next = require('next');
const readline = require('readline');
const http = require('http');

const { connectToDatabase, disconnectFromDatabase } = require('./pages/database/connectionManager');

const searchDocument = require('./pages/database/searchDocument');
const updateDocument = require('./pages/database/updateDocument');
const insertDocument = require('./pages/database/insertDocument');
const deleteDocument = require('./pages/database/deleteDocument');
const readDocument = require('./pages/database/readDocument');
const executeQuery = require('./pages/database/executeQuery');
const { checkCollections } = require('./pages/database/checkCollections');
const { generateDocs, generateAdvertiserDocs, updateWishlistTitles } = require('./pages/database/generateDocs');
const { listInvalidDocuments } = require('./pages/database/listInvalidDocuments');
const { deleteInvalidDocuments } = require('./pages/database/deleteInvalidDocuments');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(async () => {
    const server = http.createServer(handle);
    const port = process.env.PORT || 3000;

    // Wait for the database connection to be established
    clearConsole();
    const dbConnection = await connectToDatabase(process.env.MONGODB_URI);

    const fs = require('fs');
    const path = require('path');

    // Get the collection names from the models directory
    const modelsDirectory = path.join(__dirname, 'pages', 'models');
    const collections = fs.readdirSync(modelsDirectory)
        .map(file => path.parse(file).name);

    await checkCollections(dbConnection, collections);

    // Start the HTTP server
    server.listen(port, err => {
        if (err) throw err;
        console.log(`> Ready on `+process.env.MONGODB_URI+` - use 'help' to see the list of commands\n`);
        console.log("WARNING: IF ARGUMENTS ARE NOT PROVIDED CORRECTLY, IT\'S ON YOU! THIS IS CONSOLE MODE!\n")

        // Now that the database is connected, start the readline interface
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: 'MANUAL-CLI> '
        });

        rl.prompt();

        rl.on('line', (line) => {
        const [command, ...args] = parseCommandLine(line);

            switch (command) {
                case 'help':
                    console.log
                    (
                        'Command Guide: \n'+
                        'WARNING: IF ARGUMENTS ARE NOT PROVIDED CORRECTLY, IT\'S ON YOU! THIS IS CONSOLE MODE!\n\n'+
                        'help - Show this help message \n'+
                        'exit - Exit the CLI \n'+
                        'quit - Exit the CLI \n'+
                        'clear - Clear the console \n'+
                        'search <collection name> <search field> <search term 1> ... <search term N> - Search a document \n'+
                        'update <collection name> <query> <update> - Update a document \n'+
                        'insert <collection name> <document> - Insert a document \n'+
                        'delete <collection name> <query> - Delete a document \n'+
                        'read <collection name> <query> - Read a document \n'+
                        'executeQuery <query> - Execute a query \n'+
                        'generate <numUsers> <numWishlistsPerUser> <numProductsPerWishlist> <numReservationsPerWishlist> - Generate N documents \n'+
                        'generateAdvDocs <numAdvertisers> <numCampaignsPerAdvertiser> <numProductsPerCampaign> <numInvoicesPerAdvertiser> - Generate N documents \n'+
                        'updateWishlistTitles - Update the wishlist titles for incomplete problems \n'+
                        'updateCategories - Update the product categories with checks, slow \n' +
                        'listInvalidDocuments <fieldName> - List documents with missing or null field \n'+
                        'deleteInvalidDocuments <fieldName> - Delete documents with missing or null field \n'
                    );
                break;

                case 'exit':
                    rl.close();
                break;

                case 'quit':
                    rl.close();
                break;

                case 'clear':
                    clearConsole();
                break;

                case 'search':
                    const searchTerms = args.slice(2);
                    searchDocument(args[0], args[1], searchTerms); //collection name, search field, array of search terms
                break;

                case 'update':
                    updateDocument(args[0], args[1], args[2]); //collection name, query, update
                break;

                case 'insert':
                    insertDocument(args[0], args[1]); //collection name, document
                break;

                case 'delete':
                    deleteDocument(args[0], args[1]); //collection name, query
                break;

                case 'read':
                    readDocument(args[0], args[1]); //collection name, query
                break;

                case 'executeQuery':
                    executeQuery(args[0]); //query
                break;

                case 'generate':
                    generateDocs(Number(args[0]), Number(args[1]), Number(args[2]), Number(args[3])); //numUsers, numWishlistsPerUser, numProductsPerWishlist, numReservationsPerWishlist
                break;

                case 'generateAdvDocs':
                    generateAdvertiserDocs(Number(args[0]), Number(args[1]), Number(args[2]), Number(args[3])); //numAdvertisers, numCampaignsPerAdvertiser, numProductsPerCampaign, numInvoicesPerAdvertiser
                break;

                case 'updateWishlistTitles':
                    updateWishlistTitles();
                break;

                case 'updateCategories':
                    updateCategoriesWithCheck();
                break;

                case 'listInvalidDocuments':
                    listInvalidDocuments(args[0]); //fieldName
                break;

                case 'deleteInvalidDocuments':
                    deleteInvalidDocuments(args[0]); //fieldName
                break;

                default:
                    console.log(`Command not recognized: '${command?command:''}' use help to see the list of commands`);
                break;
            }
            rl.prompt();
        }).on('close', async () => {
            console.log('\nClosing CLI...');
        
            // Close the server
            server.close(err => {
                if (err) {
                    console.error('Error occurred while closing the server:', err);
                    process.exit(1); // Exit with error code
                } else {
                    console.log('Server closed.');
        
                    disconnectFromDatabase();
        
                    console.log('Next.js app is shutting down...');
                    process.exit(0); // Exit without error
                }
            });
        });
    });
});

function parseCommandLine(input) {
    const regex = /(?:[^\s",]+|"[^"]*")+/g;
    const args = [];
    let match;

    while (match = regex.exec(input)) {
        // Remove double quotes from the matched string if present
        const arg = match[0].replace(/^"|"$/g, '');
        args.push(arg);
    }

    return args;
}

function clearConsole() {
    // CSI[2J clears entire screen, CSI[H moves the cursor to top-left corner
    process.stdout.write('\x1B[2J\x1B[H');
}
