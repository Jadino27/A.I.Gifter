import csv
import random
from faker import Faker
from bson import ObjectId

# Create a Faker instance
fake = Faker()

# Define the number of users you want to generate
number_of_users = 10

# Generate user data
users_data = [
    {
        "userId": str(ObjectId()),
        "wishlistId": '',  # Empty string for no wishlist
        "giftReservationId": '',  # Empty string for no gift reservation
        "password": fake.password(),
        "email": fake.email(),
        "role": random.choice(['customer', 'admin', 'advertiser'])
    }
    if role == 'customer' else
    {
        "userId": str(ObjectId()),
        "password": fake.password(),
        "email": fake.email(),
        "role": role
    }
    for _ in range(number_of_users)
    for role in ['customer', 'admin', 'advertiser']
]

# Define the header of the CSV file
headers = ["userId", "wishlistId", "giftReservationId", "password", "email", "role"]

# Define the file path
csv_file_path = 'registered_users.csv'

# Write data to CSV file
with open(csv_file_path, mode='w', newline='') as file:
    writer = csv.DictWriter(file, fieldnames=headers)
    writer.writeheader()
    for user in users_data:
        writer.writerow(user)

# Output the path to the CSV file
print(f"CSV file created at: {csv_file_path}")

