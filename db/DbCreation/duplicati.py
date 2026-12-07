from pymongo import MongoClient

# Replace 'myDatabase' with the name of your actual database and 'myCollection' with your collection's name
database_name = 'EtsyProducts'
collection_name = 'Products'

# Connect to the MongoDB client (update the host and port if needed)
client = MongoClient('localhost', 27017)

# Select the database and collection
db = client[database_name]
collection = db[collection_name]

# Aggregation pipeline to find duplicate listing_ids
pipeline = [
    {
        '$group': {
            '_id': '$listing_id',  # Group by listing_id
            'ids': {'$push': '$_id'},  # Push all ids to a list
            'count': {'$sum': 1}  # Count occurrences
        }
    },
    {
        '$match': {
            'count': {'$gt': 1}  # Match where count is greater than 1 (duplicates)
        }
    }
]

# Execute the aggregation pipeline
duplicates = list(collection.aggregate(pipeline))

# Print and delete duplicates
for duplicate in duplicates:
    num_duplicates = len(duplicate['ids']) - 1  # Subtract one for the original
    print(f'listing_id {duplicate["_id"]} has {num_duplicates} duplicates.')

    # Skip the first document to keep it, and remove the rest
    ids_to_remove = duplicate['ids'][1:]
    collection.delete_many({'_id': {'$in': ids_to_remove}})

# Print total duplicates removed
total_duplicates = sum(len(dup['ids']) - 1 for dup in duplicates)
print(f'Total duplicates removed: {total_duplicates}')

# Close the connection to the MongoDB client
client.close()
