import { CaretDownOutlined } from "@ant-design/icons";
import styles from "./home.module.css";
import Product from "../../components/products/Product";
import MetaData from "../../components/layout/MetaData";
import { useAppDispatch, useAppSelector } from "../../redux/reduxHooks";
import { useEffect } from "react";
import { fetchProducts } from "../../redux/actions/productActions";
import { BASE_URL } from "../../redux/store";
import { ProductState } from "../../types/redux";
import { Skeleton, Spin } from "antd";
import Loader from "../../components/Loader";

const Home = () => {
  const product: ProductState = useAppSelector((state) => state.product);
  const dispatch = useAppDispatch();

  return (
    <div>
      <MetaData title="IDH" />
      <h1>Hello</h1>
    </div>
  );
};

export default Home;
