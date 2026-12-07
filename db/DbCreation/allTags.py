from pymongo import MongoClient

# Connettiti al client MongoDB
client = MongoClient('mongodb://localhost:27017/')

# Seleziona il database e la collezione
db = client['EtsyProducts']  # Sostituisci con il nome del tuo database
collection = db['Products']  # Sostituisci con il nome della tua collezione

# Pipeline di aggregazione per trovare tutti i tag unici
pipeline = [
    {"$unwind": "$tags"},  # Espandi l'array dei tag
    {"$group": {"_id": "$tags"}},  # Raggruppa per tag per eliminare i duplicati
    {"$sort": {"_id": 1}}  # Ordina i tag alfabeticamente (opzionale)
]

# Esegui la pipeline di aggregazione
tags_cursor = collection.aggregate(pipeline)

# Estrai i tag in una lista
all_unique_tags = [doc['_id'] for doc in tags_cursor]
#save the array in a file
f = open("allTags.txt", "w", encoding="utf-8")
for tag in all_unique_tags:
    f.write(tag + "\n")
f.close()

# Stampa la lista di tutti i tag unici
print(all_unique_tags)

# Chiudi la connessione al client MongoDB
client.close()
