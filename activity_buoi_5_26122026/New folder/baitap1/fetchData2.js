// Hàm lấy dữ liệu từ API
async function fetchFoodData() {
  try {
    const response = await fetch('https://dummyjson.com/products'); //await: chờ sever phản hồi

    // Kiểm tra xem phản hồi có thành công không
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const foodData = await response.json(', ');// chuyển dữ liệu từ json thành javascript

    //Lấy mảng products bằng destructuring
    const { products } = foodData;

    // Duyệt qua từng sản phẩm thực phẩm và destructure dữ liệu
    products.forEach(({ id, title, price, description, category }) => {
      console.log(`ID: ${id}`);
      console.log(`Name: ${title}`);
      console.log(`Price: $${price}`);
      console.log(`Description: ${description}`);
      console.log(`Category: ${category}`);
      console.log('------------------------------');
    });
  } catch (error) {
    console.error('Error fetching food data:', error);
  }
}

// Gọi hàm để thực hiện yêu cầu API
fetchFoodData();