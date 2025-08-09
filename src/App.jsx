import React from "react";
import Navbar from "./components/navbar";
import Header from "./components/header";
import Hero from "./components/hero";
import Article from "./components/articles";
import Table from "./components/table";
import Aside from "./components/aside";
import Footer from "./components/footer";

function App() {
  return (
    <>
      <Navbar />
      <Header />
      <Hero />
      <div className="container flex flex-col md:flex-row mx-auto p-6">
        <main className="flex-1">
          <Article />
          <Table />
        </main>
        <Aside />
      </div>
      <Footer />
    </>
  );
}

export default App;
