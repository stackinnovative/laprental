# Kochi Laptops content studio (Sanity)

Project `08bodzl4`, organisation `ou18ibwc7`, dataset `production`.

Everything editable on the site lives here: site settings and contact details, prices and rental
terms, the home page, laptop models, the solutions, about, laptops and contact pages.

## Open the studio

```sh
cd studio
npm install        # first time only
npm run dev        # http://localhost:3333
```

Sign in with the Sanity account that has access to the project.

## Publish changes

The site reads published content only. After editing, click **Publish** in the studio.
The website shows the change after the next build. The build hook is set up later,
with the hosting choice (see TODO-CLIENT.md).

## Prices

Prices are in **Prices & rental terms**. Leave a price empty to show `[PRICE]` on the site.
A laptop model uses the price that matches its URL slug: `entry`, `professional` or `premium`.

## Seed the first content (developer, once)

`npm run seed:sanity` in the site root loads `src/data/cms.seed.json` into the project.
It needs a write token in the site's `.env`:

    SANITY_WRITE_TOKEN=...   # create at sanity.io/manage > project > API > Tokens (Editor)

Never commit the token. Seeding replaces the documents it creates, so run it only on the first import.
