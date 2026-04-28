import { randomUUID } from "crypto";
import { env } from "../config/env.js";
import { Request } from "../models/Request.js";
import { store } from "./inMemoryStore.js";

function toPlainRequest(request) {
  if (!request) {
    return null;
  }

  if (typeof request.toObject === "function") {
    const objectRequest = request.toObject();
    return {
      ...objectRequest,
      id: objectRequest._id?.toString(),
    };
  }

  return { ...request };
}

export async function createRequest(payload) {
  if (env.useInMemoryDb) {
    const request = {
      id: randomUUID(),
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.requests.push(request);
    return toPlainRequest(request);
  }

  const request = await Request.create(payload);
  return toPlainRequest(request);
}

export async function getRequestById(id) {
  if (env.useInMemoryDb) {
    return toPlainRequest(store.requests.find((request) => request.id === id));
  }

  const request = await Request.findById(id).lean();
  return toPlainRequest(request);
}

export async function listRequests() {
  if (env.useInMemoryDb) {
    return store.requests
      .map((request) => toPlainRequest(request))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const requests = await Request.find().sort({ createdAt: -1 }).lean();
  return requests.map((request) => toPlainRequest(request));
}

export async function listRequestsByDonor(donorId) {
  const requests = await listRequests();
  return requests.filter((request) => request.donorId === donorId);
}

export async function listRequestsByReceiver(receiverId) {
  const requests = await listRequests();
  return requests.filter((request) => request.receiverId === receiverId);
}

export async function updateRequest(id, updates) {
  if (env.useInMemoryDb) {
    const requestIndex = store.requests.findIndex((request) => request.id === id);

    if (requestIndex === -1) {
      return null;
    }

    store.requests[requestIndex] = {
      ...store.requests[requestIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return toPlainRequest(store.requests[requestIndex]);
  }

  const request = await Request.findByIdAndUpdate(
    id,
    { ...updates, updatedAt: new Date() },
    { new: true }
  ).lean();

  return toPlainRequest(request);
}
