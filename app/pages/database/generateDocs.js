
const ProgressBar = require('progress');
const mongoose = require('mongoose');

const faker = require('faker');

// Import the necessary models
const AdCampaign = require('../models/AdCampaign');
const AdvertisedProduct = require('../models/AdvertisedProduct');
const GiftReservation = require('../models/GiftReservation');
const Invoice = require('../models/Invoice');
// const ProductCategory = require('../models/ProductCategory');
// const Products = require('../models/Products'); // esiste già
const RegisteredUser = require('../models/RegisteredUser');
const Wishlist = require('../models/Wishlist');

// Import the database connection tools
const { getDbConnection } = require('../database/connectionManager');
const updateDocument = require('./updateDocument');
    


async function getRandomProducts(numDocs, collectionName) 
{
    const db = getDbConnection();
    const collection = db.collection(collectionName);

    // Get the count of all existing documents in the collection
    const totalDocs = await collection.countDocuments();

    // Generate N random indexes
    const randomIndexes = Array.from({length: numDocs}, () => Math.floor(Math.random() * totalDocs));

    // Fetch the documents at the random indexes
    const randomProductsPromises = randomIndexes.map(async (index) => {
        try {
            const doc = await collection.find().skip(index).limit(1).toArray();
            if (!doc.length) {
                throw new Error(`No document found at index ${index}`);
            }
            return {
                _id: doc[0]._id,
                title: doc[0].title,
                url: doc[0].url
            };
        } catch (error) {
            console.error(`Error fetching document at index ${index}:`, error);
            return null; // Return null if there was an error
        }
    });

    const randomProducts = await Promise.all(randomProductsPromises);
    return randomProducts.filter(product => product !== null); // Filter out null values (errors)
}

async function getRandomDocs(numDocs, collectionName, fieldsArray) 
{
    const db = getDbConnection();
    const collection = db.collection(collectionName);

    // Get the count of all existing documents in the collection
    const totalDocs = await collection.countDocuments();

    // Generate N random indexes
    const randomIndexes = Array.from({length: numDocs}, () => Math.floor(Math.random() * totalDocs));

    // Fetch the documents at the random indexes
    const randomDocsPromises = randomIndexes.map(async (index) => {
        try {
            const doc = await collection.find().skip(index).limit(1).toArray();
            if (!doc.length) {
                throw new Error(`No document found at index ${index}`);
            }
            const selectedFields = {};
            fieldsArray.forEach(field => {
                selectedFields[field] = doc[0][field];
            });
            return selectedFields;
        } catch (error) {
            console.error(`Error fetching document at index ${index}:`, error);
            return null; // Return null if there was an error
        }
    });

    const randomDocs = await Promise.all(randomDocsPromises);
    return randomDocs.filter(doc => doc !== null); // Filter out null values (errors)
}

function generateID() 
{
    const characters = '0123456789abcdef'.split('');
    let id = '';
    
    // Fisher-Yates shuffle algorithm to shuffle the characters array
    for (let i = characters.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [characters[i], characters[j]] = [characters[j], characters[i]];
    }
    
    for (let i = 0; i < 24; i++) {
        id += characters[i % characters.length];
    }
    return id;
}

async function updateWishlistTitles()
{
    const db = await getDbConnection();
    db.collection('Wishlist').find().forEach((doc) => {
        db.collection('Wishlist').updateOne(
            { _id: doc._id },
            { $set: { title: faker.lorem.words() } }
        );
    });
}

/*
async function updateCategoriesWithCheck() 
{
    // Create product categories -> basically the tags
    connection = getDbConnection();

    // Split the tags list into an array
    tagsArray = process.env.TAGS_LIST.split('\n');

    // Remove any empty elements from the array
    filteredTagsArray = tagsArray.filter(tag => tag.trim() !== '');
    
    // Create the product categories, which are the tags
    productCategories = [];
    
    const categoriesDB = await connection.collection('ProductCategory').find().toArray();

    const categoryNames = categoriesDB.map(c => c.name);

    for (let i = 0; i < filteredTagsArray.length; i++) {
        const productCategory = new ProductCategory({
            name: filteredTagsArray[i],
            products: [],
        });
        productCategories.push(productCategory);
    }

    for (let i = 0; i < productCategories.length; i++)
    {
        if (!categoryNames.includes(productCategories[i].name)) {
            await connection.collection('ProductCategory').insertOne(productCategories[i]);
            console.log(`Category ${productCategories[i].name} created`);
        } else {
            //console.log(`Category ${productCategories[i].name} already exists`);
        }
    }
}
*/

async function generateDocs(numUsers = 1, numWishlists = 1, numProductsPerWishlist = 5, numReservations = 0) 
{
    const bar = new ProgressBar('Generating Documents: [:bar] :percent', { total: numUsers, width: 50});

    if(numProductsPerWishlist < numReservations)
    {
        console.log('Error: numProductsPerWishlist must be >= numReservations');
        console.log('numProductsPerWishlist: ', numProductsPerWishlist);
        console.log('numReservations: ', numReservations);
        console.log('numUsers: ', numUsers);    
        console.log('numWishlists: ', numWishlists);
        return;
    }   

    // Use a loop to user-related documents
    for (let i = 0; i < numUsers; i++)
    {

        // every cycle generates a new RegisteredUser and the correlated documents
        // ------------------------- ID Generation -------------------------

        // Generate coherent random values
        userId = generateID();
    
        // wishlist id array

        wishlistIdArray = [];
        for (let i = 0; i < numWishlists; i++) {
            id = await generateID();
            wishlistIdArray.push(id);
        }

        // gift reservation id array
        giftReservationArray = [];
        for (let i = 0; i < numReservations*numWishlists ; i++) {
            id = await generateID();
            giftReservationArray.push(id);
        }

        // ---------------------- Document Generation ----------------------

        // Create a new user
        registeredUser = new RegisteredUser({
            _id: userId,
            wishlistId: wishlistIdArray,
            giftReservationId: giftReservationArray,
            password: faker.internet.password(),
            email: faker.internet.email(),
            role: 'customer',
        });

        // Create some the new wishlists for the user
        wishlists = [];

        // Create some gift reservations for the user (for each wishlist)
        giftReservations = [];

        for (let i = 0; i < numWishlists; i++) {
            
            productArray = await getRandomProducts(numProductsPerWishlist, 'Products') // get N random product ids from the Products collection
            

            wishlist = new Wishlist({
                _id: wishlistIdArray[i],
                ownerId: userId,
                products: productArray,
            });

            wishlists.push(wishlist);

            for (let j = 0; j < numReservations; j++)
            {
                let userDoc = await getRandomDocs(1, 'RegisteredUser', ["_id"]);

                // create a gift reservation for each product in the wishlist and update the corresponding user document
                giftReservation = new GiftReservation({ 
                    _id: giftReservationArray[i*numReservations+j].toString(),
                    customerId: userId,
                    productId: productArray[j]._id.toString(), // the product array lenght is always >= of the number of reservations
                    wishlistId: wishlistIdArray[i],
                    reserverId: userDoc[0]._id.toString(),
                });

                updateDocument( 'RegisteredUser', { userId: userId }, { $push: { giftReservationId: giftReservationArray[i*numReservations+j].toString() } } )
                .catch(err => console.error(err));

                giftReservations.push(giftReservation);
            }
        }


        // ------------------------- Document Push -------------------------
        
        // Save the documents to the database
        //start transaction
        const session = await mongoose.startSession();
        session.startTransaction();

        try {
            registeredUser.save()
                .catch((err) => {
                    console.log(err);
                });

            for (let i = 0; i < numWishlists; i++) {
                await wishlists[i].save()
                    .catch((err) => {
                        console.log(err);
                    });

                for (let j = 0; j < numReservations; j++) {
                    await giftReservations[i * numReservations + j].save()
                        .catch((err) => {
                            console.log(err);
                        });
                }
            }

            await session.commitTransaction();
        } catch (error) {
            console.error(error);
            await session.abortTransaction();
        } finally {
            session.endSession();
        }
        bar.tick();
    }
    console.log('Documents generated');
}

async function generateAdvertiserDocs(numAdvertisers = 1, numCampaignsPerAdvertiser = 1, numProductsPerCampaign = 1, numInvoicesPerAdvertiser = 1) {
    const bar = new ProgressBar('Generating Advertiser Documents: [:bar] :percent', { total: numAdvertisers, width: 50});

    for (let i = 0; i < numAdvertisers; i++) {
        const advertiserId = generateID();
        const advertiser = new RegisteredUser({
            _id: advertiserId,
            email: faker.internet.email(),
            password: faker.internet.password(),
            role: 'advertiser',
        });

        const adCampaigns = [];
        const advertisedProducts = [];
        const invoices = [];
        const advertisedProductsIds = [];
        const adCampaignsIds = [];

        for (let j = 0; j < numCampaignsPerAdvertiser; j++) {
            adCampaignsIds[j] = generateID();
            const campaignId = adCampaignsIds[j];

            for (let k = 0; k < numProductsPerCampaign; k++) {
                advertisedProductsIds[k + j * numProductsPerCampaign] = generateID();
                const product = new AdvertisedProduct({
                    _id: advertisedProductsIds[k + j * numProductsPerCampaign],
                    adCampaignId: campaignId,
                    title: faker.lorem.words(),
                    description: faker.lorem.paragraph(),
                    price: {
                        amount: faker.datatype.number(),
                        currency_code: faker.finance.currencyCode(),
                    },
                    tags: faker.lorem.words().split(' '),
                    listing_id: faker.datatype.number(),
                    url: faker.internet.url(),
                    clicks: faker.datatype.number(),
                });

                advertisedProducts.push(product);
            }

            const campaign = new AdCampaign({
                _id: campaignId,
                advertiserId,
                campaignName: faker.lorem.words(),
                startDate: faker.date.past(),
                endDate: faker.date.future(),
                budget: faker.datatype.number(),
                targetAudience: faker.lorem.words(),
                clicks: faker.datatype.number(),
                ads: advertisedProductsIds.slice(j * numProductsPerCampaign, (j + 1) * numProductsPerCampaign),
            });

            adCampaigns.push(campaign);     
        }

        for (let l = 0; l < numInvoicesPerAdvertiser; l++) {
            const invoice = new Invoice({
                _id: generateID(),
                advertiserId,
                totalAmount: faker.datatype.number(),
                date: faker.date.past(),
            });

            invoices.push(invoice);
        }

        // Start transaction
        const session = await mongoose.startSession();
        session.startTransaction();

        try {
            await advertiser.save({ session });
            for (const campaign of adCampaigns) {
                await campaign.save({ session });
            }
            for (const product of advertisedProducts) {
                await product.save({ session });
            }
            for (const invoice of invoices) {
                await invoice.save({ session });
            }
            await session.commitTransaction();
        } catch (error) {
            console.error(error);
            await session.abortTransaction();
        } finally {
            session.endSession();
        }

        bar.tick();
    }
    console.log('Advertiser documents generated');
}

module.exports = {
    generateDocs, 
    generateID,
    generateAdvertiserDocs, 
    updateWishlistTitles,
};