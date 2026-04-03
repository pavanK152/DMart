import React from "react";
import { Link } from "lucide-react";
import Navbar from "../Components/Navbar";
import PdpComponent from "../Components/PdpComponent";
import { useParams } from "react-router-dom";

const Pdp = () => {
  const { productId } = useParams();
  return (
    <>
      <Navbar />
      <PdpComponent id={productId} />
    </>
  );
};

export default Pdp;
