from pymongo import MongoClient
import ast

# Connessione al database MongoDB
client = MongoClient('mongodb://localhost:27017/')  # Aggiorna con il tuo URL di connessione
db = client['EtsyProducts']  # Sostituisci con il nome del tuo database
collection = db['Products']  # Sostituisci con il nome della tua collezione

# Funzione per convertire il campo 'tags' in un array
def convert_tags_to_array():
    # Itera su tutti i documenti nella collezione
    for document in collection.find():
        # Verifica se il campo 'tags' esiste e è una stringa
        if 'tags' in document and isinstance(document['tags'], str):
            try:
                # Converte la stringa rappresentante un array Python in un vero array Python
                tags_list = ast.literal_eval(document['tags'])
                # Aggiorna il documento con il nuovo campo 'tags'
                collection.update_one(
                    {'_id': document['_id']},
                    {'$set': {'tags': tags_list}}
                )
                print(f"Documento con ID: {document['_id']} aggiornato")
            except ValueError as e:
                print(f"Errore nella conversione dei tag nel documento con ID: {document['_id']} - {e}")

# Esegui la funzione
convert_tags_to_array()
