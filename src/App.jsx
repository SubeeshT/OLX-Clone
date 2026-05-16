import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { AdsProvider } from './context/AdsContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ProtectedRoute from './components/common/ProtectedRoute'
import Spinner from './components/common/Spinner'


const HomePage          = lazy(() => import('./pages/HomePage'))
const LoginPage         = lazy(() => import('./pages/LoginPage'))
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'))
const PostAdPage        = lazy(() => import('./pages/PostAdPage'))
const MyAdsPage         = lazy(() => import('./pages/MyAdsPage'))


function Layout({ children, showNav = true }) {
  return (
    <>
      {showNav && <Navbar />}
      <main>{children}</main>
      {showNav && <Footer />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AdsProvider>
          <Suspense fallback={<Spinner fullPage />}>
            <Routes>
              <Route
                path="/"
                element={
                  <Layout>
                    <HomePage />
                  </Layout>
                }
              />

              <Route
                path="/login"
                element={
                  <Layout>
                    <LoginPage />
                  </Layout>
                }
              />

              <Route
                path="/product/:id"
                element={
                  <Layout>
                    <ProductDetailPage />
                  </Layout>
                }
              />

              <Route
                path="/post-ad"
                element={
                  <Layout>
                    <ProtectedRoute>
                      <PostAdPage />
                    </ProtectedRoute>
                  </Layout>
                }
              />

              <Route
                path="/my-ads"
                element={
                  <Layout>
                    <ProtectedRoute>
                      <MyAdsPage />
                    </ProtectedRoute>
                  </Layout>
                }
              />

              <Route
                path="*"
                element={
                  <Layout>
                    <div style={{
                      minHeight: '60vh',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '12px',
                      textAlign: 'center',
                      padding: '24px',
                    }}>
                      <span style={{ fontSize: 64 }}>🔍</span>
                      <h2 style={{ fontSize: 24, fontWeight: 800 }}>Page Not Found</h2>
                      <p style={{ color: '#8f9497' }}>The page you're looking for doesn't exist.</p>
                      <a href="/" style={{
                        marginTop: 12,
                        padding: '10px 24px',
                        background: '#ffce32',
                        color: '#002f34',
                        fontWeight: 800,
                        borderRadius: 8,
                        fontSize: 14,
                      }}>
                        Go Home
                      </a>
                    </div>
                  </Layout>
                }
              />
            </Routes>
          </Suspense>
        </AdsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}





