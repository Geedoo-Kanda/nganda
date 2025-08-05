import Link from 'next/link'

export default function NotFound() {
    return (
        <div className='flex justify-center items-center h-screen top-0 w-full'>
            <div>
                <p className='text-3xl text-center font-semibold'>Page introuvable</p>
                <div>
                    <img src="/images/404.svg" alt="" className='h-96 w-auto' />
                </div>
                <div className='flex justify-center'>
                    <Link href="/" className='bg-blue-600 text-white px-8 py-2 rounded-full mt-12'>Retour à l&apos;acceuil</Link>
                </div>
            </div>
        </div>
    )
}