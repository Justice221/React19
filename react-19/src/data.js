import { faker } from '@faker-js/faker';

function makeProduct() {
    return {
        id: faker.string.uuid(),
        avatar: faker.image.avatar(),
        birthday: faker.date.birthdate(),
        email: faker.internet.email(),
        name: `${faker.person.firstName()} ${faker.person.lastName()}`,
        sex: faker.person.sexType(),
        subscriptionTier: faker.helpers.arrayElement(['free', 'basic', 'business']),
    };
}

const products = Array.from({ length: 12 }, () => makeProduct());

export default products;