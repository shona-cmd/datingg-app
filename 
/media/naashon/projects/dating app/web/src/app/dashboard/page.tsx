
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { HeartIcon, XMarkIcon, StarIcon, ChatBubbleLeftRightIcon, UserIcon, CreditCardIcon } from '@heroicons/react/24/solid'
import { swipesAPI, matchesAPI, paymentsAPI, usersAPI } from '@/lib/api-client'
import { useAuthStore } from '@/store/auth'
import toast from 'react-hot-toast'

interface UserProfile {
  id: string
  firstName: string
  lastName: string
  age: number
  avatar?: string
  bio?: string
  occupation?: string
  city: string
  tribe?: string
  languages?: string[]
  interests?: string[]
}

export default function DashboardPage() {
  const router = useRouter()
  const { user, token, isAuthenticated, logout } = useAuthStore()
  const [profiles, setProfiles] = useState<UserProfile[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [matches, setMatches] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [swiping, setSwiping] = useState(false)
  const [showPremium, setShowPremium] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }
    loadData()
  }, [isAuthenticated, router])

  const loadData = async () => {
    try {
      const [discoverRes, matchesRes] = await Promise.all([
        usersAPI.getDiscover(),
        matchesAPI.getMatches(),
      ])
      setProfiles(discoverRes.data || [])
      setMatches(matchesRes.data || [])
    } catch (error) {
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const handleSwipe = async (direction: 'left' | 'right' | 'super') => {
    if (swiping || currentIndex >= profiles.length) return
    setSwiping(true)

    const currentProfile = profiles[currentIndex]

    try {
      if (direction === 'right') {
        await swipesAPI.like(currentProfile.id)
        toast.success('Liked!')
      } else if (direction === 'super') {
        if (!user?.isPremium) {
          setShowPremium(true)
          setSwiping(false)
          return
        }
        await swipesAPI.superLike(currentProfile.id)
        toast.success('Super liked!')
      } else {
        await swipesAPI.pass(currentProfile.id)
      }

      setCurrentIndex(prev => prev + 1)
    } catch (error: any) {
      if (error.response?.data?.message === 'It\'s a match!') {
        toast.success('It\'s a match!')
        setMatches(prev => [...prev, { ...currentProfile, matched: true }])
      } else {
        toast.error('Something went wrong')
      }
    } finally {
      setSwiping(false)
    }
  }

  const handlePayment = async (provider: 'MTN' | 'AIRTEL') => {
    try {
      await paymentsAPI.initiatePayment({
        amount: 50000,
        phoneNumber: '0761485613',
        provider,
        subscriptionType: 'premium_monthly',
      })
      toast.success('Payment initiated! Check your phone.')
    } catch (error) {
      toast.error('Payment failed')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <HeartIcon className="h-8 w-8 text-primary-500" />
              <span className="text-xl font-bold text-gray-800">Love Uganda</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              {!user?.isPremium && (
                <button
                  onClick={() => setShowPremium(true)}
                  className="flex items-center space-x-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-4 py-2 rounded-full font-semibold"
                >
                  <StarIcon className="h-5 w-5" />
                  <span>Premium</span>
                </button>
              )}
              <Link href="/messages" className="p-2 text-gray-600 hover:text-primary-500">
                <ChatBubbleLeftRightIcon className="h-6 w-6" />
              </Link>
              <Link href="/profile" className="p-2 text-gray-600 hover:text-primary-500">
                <UserIcon className="h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          <button className="flex-1 py-2 text-primary-500 border-b-2 border-primary-500 font-semibold">
            Discover
          </button>
          <button 
            onClick={() => router.push('/matches')}
            className="flex-1 py-2 text-gray-500 border-b-2 border-transparent font-semibold"
          >
            Matches ({matches.length})
          </button>
        </div>

        {/* Profile Cards */}
        {currentIndex < profiles.length ? (
          <div className="relative">
            <AnimatePresence>
              <motion.div
                key={profiles[currentIndex].id}
                initial={{ x: 0, opacity: 1 }}
                animate={{ 
                  x: swiping ? (swiping === true ? 300 : -300) : 0,
                  opacity: swiping ? 0 : 1 
                }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="h-96 bg-gray-200 relative">
                  {profiles[currentIndex].avatar ? (
                    <img
                      src={profiles[currentIndex].avatar}
                      alt={profiles[currentIndex].firstName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-100 to-orange-100">
                      <UserIcon className="h-32 w-32 text-gray-400" />
                    </div>
                  )}
                  
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <h2 className="text-2xl font-bold text-white">
                      {profiles[currentIndex].firstName}, {profiles[currentIndex].age}
                    </h2>
                    <p className="text-white/90 flex items-center mt-1">
                      📍 {profiles[currentIndex].city}
                    </p>
                    {profiles[currentIndex].occupation && (
                      <p className="text-white/80 mt-1">
                        💼 {profiles[currentIndex].occupation}
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-4">
                  {profiles[currentIndex].bio && (
                    <p className="text-gray-600 mb-4">{profiles[currentIndex].bio}</p>
                  )}
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {profiles[currentIndex].tribe && (
                      <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">
                        {profiles[currentIndex].tribe}
                      </span>
                    )}
                    {profiles[currentIndex].languages?.map(lang => (
                      <span key={lang} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Swipe Actions */}
            <div className="flex justify-center space-x-6 mt-6">
              <button
                onClick={() => handleSwipe('left')}
                className="p-4 bg-red-100 rounded-full hover:bg-red-200 transition-colors"
              >
                <XMarkIcon className="h-8 w-8 text-red-500" />
              </button>
              
              <button
                onClick={() => handleSwipe('super')}
                className="p-4 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full hover:scale-110 transition-transform"
              >
                <StarIcon className="h-8 w-8 text-white" />
              </button>
              
              <button
                onClick={() => handleSwipe('right')}
                className="p-4 bg-green-100 rounded-full hover:bg-green-200 transition-colors"
              >
                <HeartIcon className="h-8 w-8 text-green-500" />
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <HeartIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No more profiles</h3>
            <p className="text-gray-500">Check back later for new matches!</p>
          </div>
        )}
      </main>

      {/* Premium Modal */}
      {showPremium && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Go Premium</h2>
              <button onClick={() => setShowPremium(false)} className="text-gray-500">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <p className="text-gray-600 mb-6">
              Unlock unlimited likes, see who liked you, and more with Premium!
            </p>

            <div className="space-y-4">
              <div className="border rounded-xl p-4">
                <h3 className="font-semibold text-lg mb-2">Monthly Plan</h3>
                <p className="text-3xl font-bold text-primary-500">UGX 50,000<span className="text-base font-normal">/mo</span></p>
                <ul className="mt-4 space-y-2 text-sm text-gray-600">
                  <li>✅ Unlimited likes</li>
                  <li>✅ See who liked you</li>
                  <li>✅ Super likes every day</li>
                  <li>✅ Advanced filters</li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <button
                  onClick={() => handlePayment('MTN')}
                  className="flex items-center justify-center space-x-2 bg-yellow-500 text-white py-3 rounded-lg font-semibold"
                >
                  <span>MTN Momo</span>
                </button>
                <button
                  onClick={() => handlePayment('AIRTEL')}
                  className="flex items-center justify-center space-x-2 bg-red-500 text-white py-3 rounded-lg font-semibold"
                >
                  <span>Airtel Money</span>
                </button>
              </div>

              <p className="text-xs text-center text-gray-500 mt-4">
                Payment will be processed to: 0761485613
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

