using {india.db.master , india.db.transaction} from '../db/datamodel';

service catalogservice{@requires:'authenticated-user'
    entity businesspartner as projection on master.businesspartner;
    annotate  catalogservice.businesspartner with @(
        Capabilities : {
            InsertRestrictions : {Insertable :false},
            updateRestrictions : {Updatable : false},
            deleteRestrictions : {Deletable : false}
        }
    );

    entity address as projection on master.address;
    entity purchaseorder as projection on transaction.purchaseorder;
    entity poitems as projection on transaction.poitems;
    entity product as projection on master.product;

      //this is now only read only not perform any post request
    //here we are define someone to only see view
    entity worker @(restrict :[
        {
            grant : ['READ'],
            to :    'Viewer',
            where : 'Gender=$user.Gender'
        },
        {
            grant : ['READ','WRITE'],
            to :    'Admin'
        }
        
        ])

     as projection on master.worker
}


//we can also do expose via differnt file name incrementlogic
//Action implementation
@impl : './incrementLogic.js'
service increment{
    entity Worker as projection  on master.worker;
    action hike(ID:UUID)
}


//for highest Salary
//function implementation

@impl:'./highSal.js'
service highsal{
    entity Workers as projection on master.worker;
    function getHighestSalary() returns Decimal(15,2)
}

//procedure

service procedure{
    entity proc as  projection on master.worker
}