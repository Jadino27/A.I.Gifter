from pymongo import MongoClient
import json

# Connessione al database MongoDB
client = MongoClient('mongodb://localhost:27017/')  # Aggiorna con il tuo URL di connessione
db = client['EtsyProducts']  # Sostituisci con il nome del tuo database
collection = db['Products']  # Sostituisci con il nome della tua collezione

# Funzione per convertire il campo 'price' in un sottodocumento
def convert_price_to_subdocument():
    # Itera su tutti i documenti nella collezione
    for document in collection.find():
        # Verifica se il campo 'price' esiste e è una stringa
        if 'price' in document and isinstance(document['price'], str):
            try:
                # Converte la stringa JSON in un dizionario (oggetto Python)
                price_dict = json.loads(document['price'].replace("'", "\""))
                # Aggiorna il documento con il nuovo campo 'price'
                collection.update_one(
                    {'_id': document['_id']},
                    {'$set': {'price': price_dict}}
                )
                print(f"Documento con ID: {document['_id']} aggiornato")
            except json.JSONDecodeError as e:
                print(f"Errore nella decodifica JSON: {e} nel documento con ID: {document['_id']}")

# Esegui la funzione
convert_price_to_subdocument()
