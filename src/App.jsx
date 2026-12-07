import { Routes, Route } from "react-router";

import Layout from "./layout/Layout";
import Home from "./pages/Home";
import RegisterOrLogin from "./auth/RegisterOrLogin";
import Error404 from "./pages/Error404";
import Account from "./account/Account";
import About from "./pages/About";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />}></Route>
        <Route path="/login" element={<RegisterOrLogin />}></Route>
        <Route path="/account" element={<Account />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="*" element={<Error404 />}></Route>
      </Route>
    </Routes>
  );
}

export default App;
