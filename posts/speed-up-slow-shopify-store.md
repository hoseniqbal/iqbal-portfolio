---
title: How to speed up a slow Shopify store without a new theme
description: Most slow Shopify stores are slowed down by images, apps and leftover code, not the theme. Here is how to find what is slowing yours and fix it step by step.
date: 2026-12-23
image: /assets/blog/shopify-speed.webp
image_alt: A speed gauge reading 92 on mobile next to product images getting lighter
tags: Shopify, Speed, Core Web Vitals
---
When a Shopify store feels slow, the first idea is often "we need a new theme". Sometimes that's true. Much more often, the theme is fine and the store is carrying extra weight that has built up over the years: huge images, apps nobody uses anymore, and scripts that load on every page.

Here is the order I work in when a store owner asks me to make their site faster.

## Step 1: Measure on mobile, not desktop

Open [PageSpeed Insights](https://pagespeed.web.dev), paste your homepage, and look at the **mobile** result. Then test your best-selling product page too, because that's where buyers decide. Write down three things:

- the mobile performance score,
- Largest Contentful Paint (how long the main image or headline takes to show),
- the top items in the "Diagnose performance issues" list.

Don't chase a perfect 100. A store that goes from 25 to 60 on mobile usually feels completely different to a shopper.

## Step 2: Fix the images

Images are the most common problem I see. A hero banner exported straight from a design tool can be 3 or 4 MB on its own.

- Upload images at the size they are shown. A full width banner rarely needs to be wider than 2400 px, a product thumbnail far less.
- Save photos as JPG or WebP, not PNG. Shopify serves modern formats automatically when the theme uses its image filters.
- Avoid autoplay videos and big sliders at the top of the homepage. One strong image loads faster and usually converts better than five rotating ones.

## Step 3: Remove apps you don't use

Every app can add its own scripts and styles to your store, and some keep loading even after they're uninstalled. Go through your app list and ask of each one: did this make us money or save us time in the last three months?

After removing an app, check your theme code for leftover snippets. Search the theme files for the app's name. Old review widgets, chat bubbles and popup tools are the usual suspects.

## Step 4: Tidy what loads on every page

- **Fonts:** two font families are plenty. Each extra weight is another file.
- **Tracking:** many stores have the same pixel installed twice, once through an app and once pasted into the theme. Keep one.
- **Chat widgets and popups:** set them to load after a few seconds or only on certain pages.

## Step 5: Look at the theme itself

If the score is still poor after the steps above, then look at the theme. Older themes that were not built for Online Store 2.0 often load lots of code they don't need. Moving to a modern, lighter theme can help, but do it on a duplicate theme first and compare scores before you publish anything.

## Always work on a copy

Every one of these changes can be made on a duplicate of your live theme. Make the changes there, preview them on your own phone, run PageSpeed again, and only publish once you're happy. Your live store never goes down while you test.

## A realistic goal

For most small stores, a mobile score between 50 and 75 with a main image that shows in under three seconds is a good, honest target. Shoppers notice the difference long before they notice the number.

If your store is also sending ad traffic to a plain product page, read [why ads need a landing page](/blog/shopify-ad-landing-page-vs-product-page) next. Speed and a focused page work best together.
