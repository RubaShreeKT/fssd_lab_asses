import {IResource,LibraryItem,DigitalResearchPaper,ResourceMeta,countAvailableItems} from "./library.js";

let store:any[]=[]
let l1=new LibraryItem(1,"ruba",true)
let l2=new DigitalResearchPaper(2,"shree",true,"https://www.example.com/")

store.push(l1)
l1.getDetails()
store.push(l2)
l2.getDetails()
 countAvailableItems(store)