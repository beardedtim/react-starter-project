import { faker } from "@faker-js/faker";

export const getItems = async () =>
  Array.from({ length: 10 }, () => ({
    id: Math.random(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    location: {
      city: faker.location.city(),
      state: faker.location.state(),
      zip: faker.location.zipCode(),
      timezone: faker.location.timeZone(),
    },
    posts: Array.from({ length: 5 }, () => ({
      id: faker.string.uuid(),
      title: faker.company.catchPhrase(),
    })),
  }));
