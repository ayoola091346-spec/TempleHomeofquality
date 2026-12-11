import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { CartDrawer } from './components/layout/CartDrawer'
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { PageTransition, ScrollToTop } from './components/layout/PageTransition'
import { BrandCurtain } from './components/preloader/BrandCurtain'
import { StoreProvider, useStore } from './context/StoreContext'
import { AboutPage } from './pages/About'
import { AdminPage } from './pages/Admin'
import { CartPage } from './pages/Cart'
import { HomePage } from './pages/Home'
import { NotFoundPage } from './pages/NotFound'
import { ReceiptPage } from './pages/Receipt'
import { ShopPage } from './pages/Shop'

/** Owner routes render without storefront chrome. */
const HIDDEN_CHROME = ['/admin', '/receipt']

function Shell() {
  const { isBooting } = useStore()
  const location = useLocation()
  const isOwnerRoute = HIDDEN_CHROME.some((path) =>
    location.pathname.startsWith(path),
  )

  return (
    <>
      <BrandCurtain visible={isBooting} />
      <ScrollToTop />
      {!isOwnerRoute && <Navbar />}

      <AnimatePresence mode="wait" initial={false}>
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/receipt" element={<ReceiptPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>

      {!isOwnerRoute && <Footer />}
      {!isOwnerRoute && <CartDrawer />}
      {!isOwnerRoute && <FloatingWhatsApp />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </BrowserRouter>
  )
}
