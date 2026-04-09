export interface IResource{
    resourceId:number,
    title:string,
    isAvailable:boolean
}

export class LibraryItem implements IResource{
    resourceId:number;
    title:string;
    isAvailable:boolean;

    constructor(resourceId:number,title:string, isAvailable:boolean){
        this.resourceId=resourceId;
        this.title=title;
        this.isAvailable=isAvailable
    }
    getDetails():void{
        console.log("ID:"+this.resourceId)
        console.log("Title:"+this.title)
        console.log("Available:"+this.isAvailable)
    }
}

export class DigitalResearchPaper extends LibraryItem{
    downloadLink:string;

    constructor(resourceId:number,title:string, isAvailable:boolean,downloadLink:string){
        super(resourceId,title,isAvailable);
        this.downloadLink=downloadLink;
    }
getDetails():void{
    super.getDetails()
    console.log("Download Link:"+this.downloadLink)
}
}

export const ResourceMeta:[string,number]=["dfgw",42]

export function countAvailableItems(arr_1:LibraryItem[]): number {
    let total = 0;

    for (let i = 0; i < arr_1.length; i++) {
        if(arr_1[i].isAvailable){
            total++
        }
    }

    console.log("Total available items: " + total);
    return total;
}