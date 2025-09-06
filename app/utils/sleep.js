export default async (delay = 100) => {
    await new Promise((resolve) => setTimeout(resolve, delay));
};
