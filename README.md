<div align="center">

# 🎁 A.I. Gifter

**Describe a person, get gift ideas: OpenAI suggestions matched against a MongoDB catalogue of Etsy products.**

[**Project report**](docs/report.pdf) · [Design presentation](docs/presentation.pdf) · [Design](#design) · [Running the app](#running-the-app)

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-ioredis-DC382D?logo=redis&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-API-412991?logo=openai&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Python](https://img.shields.io/badge/Python-pymongo-3776AB?logo=python&logoColor=white)

![Use case diagram: admins and advertisers on the back end, unregistered users and customers on the front end](docs/images/use-case-diagram.png)

</div>

A gift suggestion web app built for the *Large-Scale and Multi-Structured Databases* course at the
University of Pisa (2023/24). You describe a person in free text or by voice; the app asks OpenAI for gift ideas
and matches them against a catalogue of Etsy products stored in MongoDB. Users can save ideas in wishlists and
reserve gifts; admins and advertisers have their own pages with analytics.

This repository is a clean copy of the final version of the project. Secrets, database dumps and build output
are left out.

## What's inside

| Folder | What it is | Stack |
|---|---|---|
| [`app/`](app) | the main web app: gift suggestions (text and speech-to-text), wishlists, gift reservations, admin and advertiser pages, analytics, a CLI to manage the database | Next.js 14, React, Express, MongoDB/Mongoose, Redis (ioredis), OpenAI API |
| [`frontend/`](frontend) | a second frontend for admins and advertisers (statistics, products, gift reservations) | Next.js 14, Tailwind |
| [`db/`](db) | Python scripts that built the dataset: Etsy listings, tag list, random users, DAO/DTO layer | Python, pymongo |
| [`docs/`](docs) | project report, design presentation, UML, actors and functionalities | |

## Design

| Actor | What they can do |
|---|---|
| **Unregistered user** | register, log in, create a temporary wishlist |
| **Customer** | get gift predictions, browse products, manage wishlists and gift reservations, edit the profile |
| **Advertiser** | run ad campaigns, check their performance, manage invoices |
| **Admin** | manage the product list, approve campaigns, manage invoices, see site-wide statistics |

The document database (MongoDB) holds six collections: `Products`, `Wishlists`, `RegisteredUsers`,
`GiftReservation`, `AdvertisedProducts` and `AdCampaign`. Redis is a cache in front of it: the results of frequent
queries and analytics are stored with an expiry, so repeated requests do not hit MongoDB. The report also describes
the distributed design (a MongoDB replica set with one primary and two secondaries, six Redis instances) and the
indexes on ids, product tags, user e-mail and wishlist owner.

```mermaid
flowchart LR
    U[Browser] --> N[Next.js app<br/>pages + API routes]
    N -->|gift ideas, speech-to-text| O[OpenAI API]
    N -->|product images| E[Etsy Open API]
    N -->|Mongoose| M[(MongoDB)]
    N -->|cache| R[(Redis)]
```

## Figures

| UML class diagram | Dataset |
|---|---|
| ![UML class diagram](docs/images/uml-class-diagram.png) | ![Number of documents per collection](docs/images/dataset-size.png) |

| One of the analytics queries (report, section 5.5) |
|---|
| <img src="docs/images/query-frequent-tags.png" alt="MongoDB aggregation: most frequent tags in wishlists" width="560"> |

The dataset chart redraws the figures listed in section 2.2 of the report: the products come from the Etsy API
(about 160 MB of raw data before removing duplicates and null values).
The query outputs in the report use randomly generated data.

## Running the app

1. Start MongoDB (and Redis, used as a cache). `app/startDatabases.sh` starts a local `mongod`.
2. Create `app/.env` from [`app/.env_sample`](app/.env_sample) and fill in the keys:
   `OPENAI_API_KEY`, `MONGODB_URI`, `ETSY_API_KEY`, `ETSY_API_SECRET`, `TAGS_LIST`.
3. Install and start:
   ```bash
   cd app
   npm install
   npm run dev        # web app on http://localhost:3000
   npm run cli        # server with the database management CLI
   ```

The database dumps used during the course (products, users, wishlists, reservations; about 1 GB) are not in
the repository. The scripts in `db/` and `app/pages/database/generateDocs.js` generate a new dataset.

## Building the dataset

```bash
cd db/DbCreation
export ETSY_API_KEY=...   # your Etsy Open API key
python main.py
```

## Credits

- **Jad Mahmoud**: dataset scripts (`db/`), admin and advertiser frontend (`frontend/`), parts of the web app
- **Francesco Boldrini** ([HeroCod](https://github.com/HeroCod)): main web app (`app/`), developed in his
  repository *AIGiftSuggester*
- **Chiara Massari**: project design (co-author of the design presentation)

Project for *Large-Scale and Multi-Structured Databases*, University of Pisa, 2023/24.
The diagrams come from [`docs/`](docs); the query figure is a crop of the [project report](docs/report.pdf).
