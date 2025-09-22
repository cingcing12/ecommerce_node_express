const express = require("express");
const mssql = require("mssql");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());
const port = 3000;

const config = {
  server: "192.168.8.128",
  user: "sa",
  password: "1234",
  database: "shopWeb",
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
};

const productSearch = ["Chrome Watch", "PlayStation 5", 'Tablet X5', "iPhone 14 Pro", 'Xbox One', "VR Gaming"];


mssql
  .connect(config)
  .then(() => {
    console.log("Succesfully connected!");

    app.get("/data", async (req, res) => {
      try {
        const response = await mssql.query`select * from cart`;
        res.json(response.recordset);
      } catch (err) {
        console.error(err.message);
      }
    });

    app.post("/data", async (req, res) => {
      const { id, img, title, price, quantity } = req.body;
      if (!id || !img || !title || !price || !quantity) {
        console.error("Data are require!");
        res.status(400).json({ err: "Data are require!" });
        return;
      }

      try {
        const response = await mssql.query`select * from cart where id = ${id}`;
        if (response.recordset.length > 0) {
          await mssql.query`update cart set quantity = quantity + 1 where id = ${id}`;
          console.log(`Quantity increase!`);
          res.status(200).json(`Quantity increase!`);
        } else {
          await mssql.query`insert into cart(id, img, title, price, quantity) values(${id}, ${img}, ${title}, ${price}, ${quantity})`;
          console.log(`Add cart succesfully!`);
          res.status(200).json(`Quantity increase!`);
        }
      } catch (err) {
        console.error(err.message);
        res.status(500).json({ err: err.message });
      }
    });

    app.post("/quickView", async (req, res) => {
      const { id, img, title, price, quantity } = req.body;
      if (!id || !img || !title || !price || !quantity) {
        console.error("Data are require!");
        res.status(400).json({ err: "Data are require!" });
        return;
      }

      try {
        const response = await mssql.query`select * from cart where id = ${id}`;
        if (response.recordset.length > 0) {
          await mssql.query`update cart set quantity = quantity + ${quantity} where id = ${id}`;
          console.log(`Quantity increase!`);
          res.status(200).json(`Quantity increase!`);
        } else {
          await mssql.query`insert into cart(id, img, title, price, quantity) values(${id}, ${img}, ${title}, ${price}, ${quantity})`;
          console.log(`Add cart succesfully!`);
          res.status(200).json(`Quantity increase!`);
        }
      } catch (err) {
        console.error(err.message);
        res.status(500).json({ err: err.message });
      }
    });

    app.post("/wishlist", async (req, res) => {
      const { id, img, title, price, discount, hasHoverImg, imgHover} = req.body;

      if (!id || !img || !title || !price) {
        console.error("Data require!");
        res.status(400).json("Data require!");
        return;
      }

      try {
        const response =
          await mssql.query`select * from wishlist where id = ${id}`;
        if (response.recordset.length > 0) {
          console.log("This products already in wishlist!");
          res.status(200).json("This products already in wishlist!");
        } else {
          await mssql.query`insert into wishlist(id, img, title, price, discount, hasHoverImg, imgHover) values(${id}, ${img}, ${title}, ${price}, ${discount}, ${hasHoverImg}, ${imgHover})`;
          console.log("Add Wishlist successfully!");
          res.status(200).json("Add Wishlist successfully!"); 
        } 
      } catch (err) {
        console.error(err.message);
        res.status(404).json({ err: err.message });
      }
    });

    app.get("/wishlist", async (req, res) => {
      try {
        const response = await mssql.query`select * from wishlist`;
        res.json(response.recordset);
      } catch (err) {
        console.error(err.message);
        res.status(404).json({ err: err.message });
      }
    });

    app.delete('/wishlist/:id', async (req, res) => {
      const {id} = req.params;
      if(!id){
        console.error("Id are require!");
        res.status(400).json("Id are require!");
        return;
      }

      try{
        await mssql.query`delete from wishlist where id = ${id}`;
        console.log('Delete successfully!');
        res.status(200).json('Delete successfully!');
      }catch(err){
        console.error(err.message);
        res.status(404).json({err: err.message}); 
      }
    })

    app.post('/wishlistAddCart', async (req, res) => {
      const {id, img, title, price, quantity} = req.body;

      if(!id || !img || !title || !price || !quantity){
        console.error("Data are require!");
        res.status(400).json("Data are require!");
        return;
      }

      try{
        const response = await mssql.query`select * from cart where id = ${id}`;

        if(response.recordset.length > 0){
          await mssql.query`update cart set quantity = quantity + 1 where id = ${id}`,    
          console.log("Quantity increase!");
          res.status(200).json("Quantity increase!");
        }else{
          await mssql.query`insert into cart(id, img, title, price, quantity) values(${id}, ${img}, ${title}, ${price}, ${quantity})`;
          console.log("Add cart Success!");
          res.status(200).json("Add cart Success!");
        }
      }catch(err){
        console.log(err.message);
        res.status(404).json({err: err.message});
      }
    })

    app.delete('/cart/:id', async (req, res) => {
      const {id} = req.params;
      if(!id){
        console.error("Id require!");
        res.status(400).json("Id require!");
        return;
      }

      try{
        await mssql.query`delete from cart where id = ${id}`;
        console.log('Cart delete successfully!');
        res.status(200).json("Cart delete successfully!");
      }catch(err){
        console.error(err.message);
        res.status(404).json({err: err.message});
      }
    })

    app.put("/cart/:id", async (req, res) => {
      const {id} = req.params;
      const {quantity} = req.body;

      if(!id || !quantity){
        console.error('Data require!');
        res.status(400).json("Data require!");
        return;
      }

      try{
        await mssql.query`update cart set quantity = ${quantity} where id = ${id}`;
        console.log("Quantity updated!");
        res.status(200).json("Quantity updated!");

      }catch(err){
        console.error(err.message);
        res.status(404).json({err: err.message});
      }
    })

    app.get("/searchProduct", async (req, res) => {
      const searchItem = req.query.searchItem.toLowerCase();
      try{
        const find = productSearch.find(item => item.toLowerCase().includes(searchItem));
        if(find){
          res.status(200).json(find);
        }else{
          res.status(404).json({err: "Not Found!"});
        }
      }catch(err){
        res.status(500).json({err: err.message});
      }
    })

    app.listen(port, () => {
      console.log(`Server running: http://localhost:${port}/data`);
    });
  })
  .catch((err) => {
    console.error(err.message);
  });
