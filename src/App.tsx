// import LandingPage from './common/Landingpage'
import { Outlet, Route, Routes } from 'react-router-dom'


// import RestaurantProfile from './RestuarentProfile'
import AddProfile from './Addprofile'
// import AuthCard from './logins/AuthCard'
// import Dashboard from './common/Dashboard'
import HotelOwnerAuthCard from './logins/HotelOwnerAuthCard'
// import RestaurantProfile from './features/restuarant/RestuarentProfile'
import ProtectedRoute from './ProtectedRoute'
import Selectplan from './hotelcomponents/Selectplan'
import Hotellayout from './layout/Hotellayout'
import Reviews from './hotelcomponents/Reviews'
import Menu from './hotelcomponents/Menu'
import Complaints from './hotelcomponents/Complaints'
import Listbranches from './hotelcomponents/Listbranches'
import OverView from './features/restuarant/OverView'
import TableManagement from './restaurents/TableManagement'
import StaffManagement from './restaurents/StaffManagement'
import StaffLogin from './logins/StaffLogin'
import UserMenuView from './User pages/UserMenuView'
import LandingPageWrapper from './common/LandingPageWrapper'
import Aboutus from './common/Aboutus'
import ContactUs from './common/ContactUs'
import HowItWorks from './common/HowItWorks'
import CustomerRequests from './User pages/CustomerRequests'
import PasswordRecovery from './logins/PasswordRecovery'

// import AuthCard from './app/AuthCard'

function App() {
  return (
    <>
      {/* <LandingPage/> */}
      <Routes>

        {/* <Route path="/register" element={<AuthCard />} /> */}
        <Route path='/owner/login' element={<HotelOwnerAuthCard />} />
        <Route path='/owner/register' element={<HotelOwnerAuthCard />} />
        <Route path="/staff/login" element={<StaffLogin />} />
        <Route path="/forgot-password" element={<PasswordRecovery />} />
        <Route path="/reset-password/:resetToken" element={<PasswordRecovery />} />
        {/* <Route path='/login' element={<AuthCard />} /> */}
        <Route path="/menu/:token" element={<UserMenuView />} />

        {/* <Route path='/about' element={<Aboutus />} /> */}
        {/* <Route path='/contactus' element={<ContactUs />} /> */}
        {/* <Route path='/how-it-works' element={<HowItWorks />} /> */}
        <Route element={<ProtectedRoute allowedRoles={["owner"]} />}>

        </Route>
        <Route path='/' element={<LandingPageWrapper />} />
        {/* <Route path='/landingpage' element={<LandingPage />} /> */}
        <Route path='/create-profile' element={<AddProfile />} />


        <Route element={<Hotellayout><Outlet /></Hotellayout>}>
          <Route path='/select-plan' element={<Selectplan />} />
          {/* <Route path='/restaurent-profile' element={<RestaurantProfile />} /> */}
          <Route path='/about' element={<Aboutus />} />
          <Route path='/contactus' element={<ContactUs />} />
          <Route path='/how-it-works' element={<HowItWorks />} />
          {/* <Route path="/owner/dashboard" element={<Dashboard />} /> */}
          <Route path='/reviews' element={<Reviews />} />
          <Route path="/owner/menu/:restaurantId" element={<Menu />} />
          <Route path='/complaints' element={<Complaints />} />
          <Route path='/list/branches' element={<Listbranches />} />
          <Route path='/overview' element={<OverView />} />
          <Route path='/owner/tables' element={<TableManagement />} />
          <Route path='/customer/request' element={<CustomerRequests />} />
          <Route path='/owner/staff' element={<StaffManagement />} />
        </Route>

      </Routes>
    </>
  )
}

export default App