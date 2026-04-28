import { randomUUID } from "crypto";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { store } from "./inMemoryStore.js";

function toPlainUser(user) {
  if (!user) {
    return null;
  }

  if (typeof user.toObject === "function") {
    const objectUser = user.toObject();
    return {
      ...objectUser,
      id: objectUser._id?.toString(),
    };
  }

  return { ...user };
}

export async function createUser(payload) {
  if (env.useInMemoryDb) {
    const user = {
      id: randomUUID(),
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.users.push(user);
    return toPlainUser(user);
  }

  const user = await User.create(payload);
  return toPlainUser(user);
}

export async function findUserByEmail(email) {
  if (env.useInMemoryDb) {
    return toPlainUser(store.users.find((user) => user.email === email));
  }

  const user = await User.findOne({ email }).lean();
  return toPlainUser(user);
}

export async function findUserById(id) {
  if (env.useInMemoryDb) {
    return toPlainUser(store.users.find((user) => user.id === id));
  }

  const user = await User.findById(id).lean();
  return toPlainUser(user);
}

export async function listUsers() {
  if (env.useInMemoryDb) {
    return store.users.map((user) => toPlainUser(user));
  }

  const users = await User.find().lean();
  return users.map((user) => toPlainUser(user));
}
