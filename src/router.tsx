import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CommercePage } from "./pages/CommercePage";
import { ProductPage } from "./pages/ProductPage";
import { ConfirmationPage } from "./pages/ConfimationPage";
import { DeliveryPage } from "./pages/DeliveryPage";
import { DiscountPage } from "./pages/DiscountPage";
import { LastPage } from "./pages/LastPage";
import { PaymentPage } from "./pages/PaymentPage";
import { TestePage } from "./pages/TestePage";
import OrdersPage from "./pages/OrdersPage";
import { ColabPage } from "./pages/ColabPage";
function RouterApp(){
    return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<CommercePage/>}/>
            <Route path="/product" element={<ProductPage/>}/>
            <Route path="/confirmation" element={<ConfirmationPage/>}/>
            <Route path="/delivery" element={<DeliveryPage/>}/>
            <Route path="/discount" element={<DiscountPage/>}/> 
            <Route path="/last" element={<LastPage/>}/>
            <Route path="/orders" element={<OrdersPage/>}/>
            <Route path="/payment" element={<PaymentPage/>}/>
            <Route path="/teste" element={<TestePage/>}/>
            <Route path="/colab" element={<ColabPage/>}/>
        </Routes>
    </BrowserRouter>
    )
}

export default RouterApp