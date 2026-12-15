// feature : favourites
// owner : 2410319

import { useEffect, useState} from 'react'
import { collection, doc, onSnapshot, setDoc, deleteDoc, serverTimestamp} from 'firebase/firestore'
import { db } from '../firebase.js'
import { useAuth } from '../hooks/useAuth.js'

export function useFavourites(){
    const {user} = useAuth()
    const uid = user?.uid
    const [favourites, setFavourites] = useState([])

    useEffect(() =>{
        if (!uid) return
        const ref = collection(db,'users',uid,'favourites')
        return onSnapshot(ref,(snap)=> {
             setFavourites(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    })
  }, [uid])
  async function toggleFavourite(item){
    try{
    const ref = doc(db, 'users', uid,'favourites',item.id)
    if(favourites.some((f)=> f.id === item.id)){
        await deleteDoc(ref)
    }else{
        await setDoc(ref,{
            name: item.name,
            price: item.price,
            vendorId: item.vendorId,
            createdAt: serverTimestamp(),
        })
    }
    } catch (err) {
        console.error('Favourite failed:', err.code, err.message)
    }
}
    return { favourites: uid ? favourites : [], toggleFavourite }
  }