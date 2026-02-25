import { Factory } from "rosie";
import { faker } from "@faker-js/faker";

export const generateEmail = new Factory().attr("email", () =>
  faker.internet.email(),
);
