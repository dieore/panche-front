import productService from "../services/productService";

const stockControl = async (listOfProducts) => {
   for (let soldOutProduct of listOfProducts) {
      const res = await productService.findById(soldOutProduct.id);
      let newStock = Number(res.data.stock) - Number(soldOutProduct.cantidad);
      productService.patch(soldOutProduct.id, { stock: newStock })
   }
};

export default stockControl;