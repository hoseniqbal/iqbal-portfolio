---
title: Shopify traffic but no sales? Find the step that leaks
description: Getting Shopify visitors but no orders? Use the conversion rate breakdown to see where shoppers stop, then fix that step first instead of guessing.
date: 2027-01-04
image: /assets/blog/traffic-no-sales.webp
image_alt: A sales funnel in a browser window narrowing from visits to orders, with the leaking step marked
tags: Shopify, Conversion, Analytics
---
When a store gets visitors but no orders, the usual reaction is to change everything: new theme, new prices, a popup, three more apps. Two weeks later nobody knows which change did what.

A better first move costs nothing. Shopify already records where people stop. Find that step, then fix only that one.

## Open the conversion rate breakdown

In your Shopify admin, go to **Analytics** and find the conversion rate breakdown. It shows the share of sessions that got to each step:

- **Added to cart:** the visitor put something in the cart.
- **Reached checkout:** the visitor opened checkout and did something there, such as typing or clicking.
- **Completed checkout:** the visitor bought.

One detail trips people up. Each percentage is a share of all sessions, not of the previous step. To see how much you lose between two steps, divide one by the other.

Say you had 1,000 sessions, 40 added to cart, 25 reached checkout and 5 bought. This is a made-up example, but the arithmetic is what you need. 40 out of 1,000 added to cart, 25 of those 40 went on to checkout, and only 5 of those 25 finished. The checkout is the place to look first, even though it has the smallest numbers.

## Check that the traffic is real

Before you blame the store, look at who is visiting.

- **Filter out bots.** Shopify's reports let you filter human and bot traffic. If most sessions vanish, you don't have a conversion problem yet, you have a traffic problem.
- **Look at sessions by location.** Hundreds of visits from countries you don't ship to will never turn into orders.
- **Look at the source.** Someone who searched for your exact product behaves very differently from someone who tapped a funny video.
- **Look at the volume.** With 80 sessions, zero orders tells you almost nothing. Wait for several hundred real visits before drawing conclusions.

## Leak 1: people leave without adding to cart

This points to the product page, the price, or a mismatch between what brought them and what they found.

1. Open the **sessions by landing page** report and see where people actually arrive. It's often one product, not the homepage you spent weeks on.
2. Open that page on a phone. Without scrolling, can you tell what the product is, what it costs and why it's worth it?
3. Look for the questions a stranger would ask: size, material, delivery time, returns. If any answer takes more than one tap, move it up.
4. Check that the default variant is in stock. A page that opens on "Sold out" loses people who would have bought another colour.
5. If the visits come from ads, compare the ad and the page side by side. The post on [landing pages for Shopify ads](/blog/shopify-ad-landing-page-vs-product-page) explains what to change when they don't match.

## Leak 2: they add to cart but never reach checkout

The product did its job. Something in the cart stopped them.

- **A surprise in the total.** Shipping that appears late is a common reason. Put the cost, or the free shipping threshold, on the product page.
- **Different promises in different places.** If the banner says free shipping over $50 and the cart drawer says $75, people stop trusting both. Search your theme for every mention.
- **A cart that is hard to use.** On a phone, check that the checkout button is visible without scrolling, and that no chat bubble or cookie bar sits on top of it.
- **Too many upsells.** One relevant suggestion is fine. Four offers between the shopper and the button is not.

## Leak 3: they reach checkout but don't pay

These people wanted to buy, so go through the checkout yourself.

- **Shipping zones.** Enter real addresses from each country or state you sell to. If no rate covers an address, that customer cannot finish.
- **Payment methods.** Check that the methods buyers in your market expect are switched on and actually appear.
- **Taxes and duties.** A total that jumps on the last step loses people. If prices exclude tax, say so earlier.
- **Discount codes.** Try the code from your own banner. An expired code at the last step feels like a trick.
- **Failed payments.** Open some abandoned checkouts and read the timeline for payment errors.

Then place a complete order with a real card and refund it. Your payment processor may keep a small fee, but it is the closest thing to what a customer sees. If you use Shopify Payments, you can also test a single checkout session without affecting live sales. Avoid leaving the whole store in test mode, because real customers can't order while it's on.

While you repair this step, a short [abandoned cart email sequence](/blog/shopify-abandoned-cart-emails) can bring back some of the people who already left an address.

## Compare phone and desktop

Compare conversion by device type. If desktop sells and mobile doesn't, the offer is fine and the mobile layout is broken. Typical causes are a sticky bar covering the add to cart button, a size picker that is hard to tap, or a page that takes too long to load.

## Fix one thing, then wait

Write down the date, the change and the current percentage for that step. Change one thing. Then leave it alone until you've had a similar number of sessions as before, and compare the same step again.

A small store won't get perfect statistics this way. It will get a clear before and after, which beats five changes on a Sunday night.

Make theme edits on a duplicate theme so the live store keeps selling while you test.

## When it isn't the website

Sometimes the numbers show visitors reading, coming back and still not buying. That can mean the price is high for an unknown brand, the product is on Amazon for less, or the audience is wrong. No theme fixes that. Asking five people who fit your customer profile to talk through the page while they use it will teach you more than another app.

If the breakdown points at the product page or cart and you'd rather hand it over, my Shopify prices are listed [here](/#pricing).
