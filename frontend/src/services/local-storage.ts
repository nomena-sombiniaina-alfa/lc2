type LocalStorageKeyType = "token"|"isAdmin"|"theme"
class LocalStorage{
    private readonly keys: LocalStorageKeyType[] = ["token", "isAdmin", "theme"]
    private validateKey(key: LocalStorageKeyType){
        if (!this.keys.includes(key)) throw new TypeError("Key not found")
    }
    get(key:LocalStorageKeyType): string|null{
        this.validateKey(key);
        return localStorage.getItem(key);
    }
    set({key, value}: {key: LocalStorageKeyType, value: string}){
        this.validateKey(key);
        localStorage.setItem(key, value)
    }
    clear(){
        this.keys.forEach(key => localStorage.removeItem(key))
    }
    delete(key: LocalStorageKeyType){
        this.validateKey(key);
        localStorage.removeItem(key);
    }
}

export const session = new LocalStorage()