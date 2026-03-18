namespace india.db;
 
using {india.db.master , india.db.transaction } from './datamodel';
 
context CDSViews {
 
    define view ![PODetails]    //views name
    as select from transaction.purchaseorder {
        key PO_ID as ![purchaseorder] ,
        PARTNER_GUID.BP_ID as ![VendorID] ,
        PARTNER_GUID.COMPANY_NAME as ![companyName] ,
        GROSS_AMOUNT as ![POGrossAmount] ,
        CURRENCY_CODE as ![POCurrency] ,
        key ITEMS.PO_ITEM_POS as ![ItemPosition] ,
        ITEMS.PRODUCT_GUID.PRODUCT_ID as ![ProductId] ,
        ITEMS.PRODUCT_GUID.DESCRIPTION as ![ProductDesc],
        PARTNER_GUID.ADDRESS_GUID.CITY as ![City],
        PARTNER_GUID.ADDRESS_GUID.COUNTRY as ![Country],
        ITEMS.GROSS_AMOUNT as ![ItemGrossAmount],
        ITEMS.NET_AMOUNT as ![ItemNetAmount]
    }
 
    define view ![ItemView]
     as select from transaction.poitems {
        key PARENT_KEY.PARTNER_GUID.NODE_KEY as ![Vendor] ,
        PRODUCT_GUID.NODE_KEY as ![ProductId] ,
        CURRENCY_CODE as ![CurrencyCode],
        NET_AMOUNT as ![NetAmount],
        TAX_AMOUNT as ![TaxAmount],
        PARENT_KEY.OVERALL_STATUS as ![POStatus]
    }


    //USING AGGREGATION

    define view ProductSum as
    select from master.product as prod {
         key PRODUCT_ID  as ![ProductId],
         texts.DESCRIPTION as ![Description],   //localize table
        (select from transaction.poitems as a {
          SUM(a.GROSS_AMOUNT) as SUM
               }
            where  a.PRODUCT_GUID.NODE_KEY = prod.NODE_KEY
           )   as PO_SUM : Decimal(10, 2)
        }
}
 