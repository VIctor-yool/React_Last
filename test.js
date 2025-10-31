const getCandy = () => {
  return new Promise((success, fail) => {
    setTimeout(() => {
      success("🍭사탕🍭");
    });
  });
};

const getChocolate = () => {
  return new Promise((success, fail) => {
    setTimeout(() => {
      success("🍫chocolate🍫");
    }, 3000);
  });
};

const example = () => {
  console.log("사탕 대기중");
  getCandy()
    .then((v) => console.log(v))
    .then((v) => console.log("나옴"));
};
const example1 = async () => {
  console.log("사탕 초콜렛 대기중");

  const result = await getCandy();
  const result1 = await getChocolate();
  console.log(result, result1);
  console.log("사탕 초콜렛나옴");
};

// example1();

const getProducts = async () => {
  const result = await fetch("https://dummyjson.com/products");
  const result1 = await result.json();
  console.log(result1);
};

getProducts();
