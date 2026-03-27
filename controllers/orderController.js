import axios from "axios";

const BASE_URL = "https://portal.packzy.com/api/v1";


const getHeaders = () => ({  
  "Api-Key": process.env.API_KEY,
  "Secret-Key": process.env.SECRET_KEY,
  "Content-Type": "application/json",
});

export const createOrder = async (req, res) => {
  try {
    console.log("API_KEY:", process.env.API_KEY);      
  console.log("SECRET_KEY:", process.env.SECRET_KEY); 
    const response = await axios.post(`${BASE_URL}/create_order`, req.body, {
      headers: getHeaders(),
    });
    res.json(response.data);
  } catch (err) {
    console.log("error1:", err.response?.data);
    res.status(500).json({ error: err.message });
  }
};

export const getOrderStatus1 = (req, res) => {

    console.log("helow111")
  res.json({
    message: "hellow world"
  })
};

export const getOrderStatus = async (req, res) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/status_by_invoice/${req.params.invoice}`,
      { headers: getHeaders() } 
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};