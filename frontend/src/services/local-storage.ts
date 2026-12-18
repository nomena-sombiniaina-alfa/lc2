class LocalStorage{
    private keys = ["token", "isAdmin", "theme"]
    get(key:string){
        if (!this.keys.includes(key)) throw new Error("Key not found")
        return localStorage.getItem(key)
    }
    set({key, value}: {key: string, value: string}){
        if (!this.keys.includes(key)) throw new Error("Key not found")
        localStorage.setItem(key, value)
    }
    clear(){
        localStorage.clear()
    }
}

export const session = new LocalStorage()