// // utils/withAuth.tsx
// import React, { useContext, useEffect } from 'react'
// import { useRouter } from 'next/navigation'
// import { AuthContext } from '../context/AuthContext'
// import SignIn from '@/components/auth'

// const withAuth = (WrappedComponent: React.FC) => {
//     return (props: any) => {
//         const { user, refreshToken } = useContext(AuthContext)
//         const router = useRouter()

//         useEffect(() => {
//             if (!user) {
//                 router.push('/login')
//             }
//         }, [user])

//         useEffect(() => {
//             const interval = setInterval(
//                 async () => {
//                     await refreshToken()
//                 },
//                 3 * 60 * 1000
//             ) // Refresh the token every 3 minutes
//             return () => clearInterval(interval)
//         }, [])

//         if (!user) {
//             return <SignIn />
//         }

//         return <WrappedComponent {...props} />
//     }
// }

// export default withAuth
