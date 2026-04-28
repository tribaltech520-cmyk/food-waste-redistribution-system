import { randomUUID } from "crypto";
import { env } from "../config/env.js";
import { Listing } from "../models/Listing.js";
import { store } from "./inMemoryStore.js";

function toPlainListing(listing) {
  if (!listing) {
    return null;
  }

  if (typeof listing.toObject === "function") {
    const objectListing = listing.toObject();
    return {
      ...objectListing,
      id: objectListing._id?.toString(),
    };
  }

  return { ...listing };
}

export async function createListing(payload) {
  if (env.useInMemoryDb) {
    const listing = {
      id: randomUUID(),
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.listings.push(listing);
    return toPlainListing(listing);
  }

  const listing = await Listing.create(payload);
  return toPlainListing(listing);
}

export async function getListingById(id) {
  if (env.useInMemoryDb) {
    return toPlainListing(store.listings.find((listing) => listing.id === id));
  }

  const listing = await Listing.findById(id).lean();
  return toPlainListing(listing);
}

export async function listListings() {
  if (env.useInMemoryDb) {
    return store.listings
      .map((listing) => toPlainListing(listing))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const listings = await Listing.find().sort({ createdAt: -1 }).lean();
  return listings.map((listing) => toPlainListing(listing));
}

export async function listListingsByDonor(donorId) {
  const listings = await listListings();
  return listings.filter((listing) => listing.donorId === donorId);
}

export async function updateListing(id, updates) {
  if (env.useInMemoryDb) {
    const listingIndex = store.listings.findIndex((listing) => listing.id === id);

    if (listingIndex === -1) {
      return null;
    }

    store.listings[listingIndex] = {
      ...store.listings[listingIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return toPlainListing(store.listings[listingIndex]);
  }

  const listing = await Listing.findByIdAndUpdate(
    id,
    { ...updates, updatedAt: new Date() },
    { new: true }
  ).lean();

  return toPlainListing(listing);
}
