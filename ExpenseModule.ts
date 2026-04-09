export type transaction=[date:string,description:string]
export interface IExpense{
    id:number;
    amount:number;
    category:string;
    transaction:transaction
}

export class BasicExpense implements IExpense{
    id:number;
    amount:number;
    category:string;
    transaction:[date:string,description:string]

    constructor(id:number,amount:number,category:string,transaction:[date:string,description:string]){
        this.id=id;
        this.amount=amount;
        this.category=category;
        this.transaction=transaction;
    }
    getSummary():string{
        return `id:${this.id} amount:${this.amount} category:${this.category} transaction:${this.transaction}`
    }
}

export class BusinessExpense extends BasicExpense{
   public gst:number

    constructor(id:number,amount:number,category:string,transaction:[date:string,description:string],gst:number){
        super(id,amount,category,transaction);
        this.gst=gst;
    }
getSummary():string{
    super.getSummary()
    return `gst:${this.gst}`
}
}