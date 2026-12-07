# A.I. Gifter

A gift suggestion web app built for the *Large-Scale and Multi-Structured Databases* course at the
University of Pisa (2023/24). You describe a person in free text or by voice; the app asks OpenAI for gift ideas
and matches them against a catalogue of Etsy products stored in MongoDB. Users can save ideas in wishlists and
reserve gifts; admins and advertisers have their own pages with analytics.

This repository is a clean copy of the final version of the project. Secrets, database dumps and build output
are left out.

**Documentation:** [project report](docs/report.pdf) (36 pages: dataset and web scraping, design, implementation, main queries, indexes) and
[design presentation](docs/presentation.pdf).

## Team

- **Jad Mahmoud**: dataset scripts (`db/`), admin and advertiser frontend (`frontend/`), parts of the web app
- **Francesco Boldrini** ([HeroCod](https://github.com/HeroCod)): main web app (`app/`), developed in his
  repository *AIGiftSuggester*
- **Chiara Massari**: project design (co-author of the design presentation)

## Structure

| Folder | What it is | Stack |
|---|---|---|
| [`app/`](app) | the main web app: gift suggestions (text and speech-to-text), wishlists, gift reservations, admin and advertiser pages, analytics, a CLI to manage the database | Next.js 14, React, Express, MongoDB/Mongoose, Redis (ioredis), OpenAI API |
| [`frontend/`](frontend) | a second frontend for admins and advertisers (statistics, products, gift reservations) | Next.js 14, Tailwind |
| [`db/`](db) | Python scripts that built the dataset: Etsy listings, tag list, random users, DAO/DTO layer | Python, pymongo |
| [`docs/`](docs) | project report, design presentation, UML, actors and functionalities | |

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
