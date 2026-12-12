import { create } from 'zustand'

const useModel=create((set)=>({
    foundModel: false,
    
    //functions
    setFoundModel: (data)=> set({foundModel: data})
}))

export default useModel