# Types

## AccessoryInsertTerm

| Value | Description |
| :---- | :---------- |
|MANUAL||
|AUTOMATIC_QUANTITY_IF_ACCESSORY_INSERTED||
|AUTOMATIC_PROPORTIONAL_QUANTITY||
|AUTOMATIC_FIXED_QUANTITY||


## Account

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[AccountZoneId](#accountzoneid)|accountZoneId|Account time zone (or time zone offset).|No|
|[ApiObjectReference](#apiobjectreference)|accountingGroupRef|Accounting group, used as criterion of the ledger assignment.|No|
|_boolean_|active|Is account active?|Yes|
|[AccountAddress](#accountaddress)|defaultAddress|Default address of account|No|
|Array<[AccountAddress](#accountaddress)>|addresses|All addresses except the default address. Use the endpoints under /erp/accounts/{id}/addresses to read and maintain the addresses of an account.|No|
|[ApiObjectReference](#apiobjectreference)|afterPickingTargetDocumentTypeRef|Reference to the target document category after the picking.|No|
|_boolean_|anonymized|Is the account anonymized?|Yes|
|[BusinessRelationType](#businessrelationtype)|businessRelationType|Business relation type.|No|
|[CalculationMode](#calculationmode)|calculationMode|calculation mode of this document|No|
|[ApiCreatableReference](#apicreatablereference)|companyLegalRef|companyLegal for this account|No|
|_string_|companyRegister|Commercial register identifier.|No|
|_string_|costCenter|Cost center.|No|
|_string_|currencyCode|currency code  IsoAlpha3|No|
|[EavAccount](#eavaccount)|custom|Custom account data|No|
|[Customer](#customer)|customer|Customer of this account|No|
|_string_|displayName|Display name.|Yes|
|_boolean_|dunningBlock|Dunning block.|No|
|_boolean_|hasActiveDuplicates|Has this Account a possible duplicate|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ScriptingDate](#scriptingdate)|initialContactAt|Initial contact at.|No|
|[ApiCreatableReference](#apicreatablereference)|initialContactTypeRef|first contact type for this account|No|
|_string_|languageCode|Account language.|No|
|_string_|loanCurrencyCode|Credit limit currency (ISO Alpha-3).|Yes|
|[AccountLoanValue](#accountloanvalue)|loanValue|Currently calculated values for the account credit limit.|Yes|
|_string_|localCourt|Competent local court.|No|
|[AccountManufacturer](#accountmanufacturer)|manufacturer|Manufacturer of this account|No|
|_string_|note|Note.|No|
|_string_|number|Address number.|No|
|_number_|payablesSum|Total payables.|Yes|
|_string_|payablesSumCurrencyCode|Total payables currency (ISO Alpha-3).|Yes|
|[PaymentAdviceMode](#paymentadvicemode)|paymentAdviceMode|Payment advice handling that overrides the payment template. Without a value the setting of the payment template applies|No|
|[AccountPerson](#accountperson)|defaultPerson|Default contact person.|No|
|Array<[AccountPerson](#accountperson)>|persons|Contact persons. Use the endpoints under /erp/accounts/{id}/persons to read and maintain the contact persons of an account.|No|
|_number_|receivablesSum|Total receivables.|Yes|
|_string_|receivablesSumCurrencyCode|Total receivables currency (ISO Alpha-3).|Yes|
|Array<[AccountRelation](#accountrelation)>|relations|Account relations.|No|
|_string_|remark|Remark.|No|
|[ApiObjectReference](#apiobjectreference)|reportGroupRef|Report group, if it deviates from the default.|No|
|[ApiObjectReference](#apiobjectreference)|responsibleUserRef|Responsible user.|No|
|[SalesAgent](#salesagent)|salesAgent|Sales Agent of this account|No|
|[Supplier](#supplier)|supplier|Supplier of this account|No|
|Array<[TagDto](#tagdto)>|tags|List of tags|No|
|Array<[TaxIdForeignCountry](#taxidforeigncountry)>|taxIds|Tax numbers.|No|
|_boolean_|taxLiabilityReversed|Is the tax liability reversed under §13b UStG?|No|
|_string_|taxNumber|Tax number.|No|
|Array<[AccountType](#accounttype)>|types|list of types, this account is used for (e.g. CUSTOMER, SUPPLIER, |No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## AccountAddress

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|additionalAddressLine1|Additional address line1|No|
|_string_|additionalAddressLine2|Additional address line2|No|
|_string_|buyerReference|Leitweg-ID|No|
|[CalculationMode](#calculationmode)|calculationMode|calculation mode of this address|No|
|_string_|city|City|No|
|Array<[Contact](#contact)>|contacts|Contacts|No|
|_string_|countryCode|Country code|No|
|[EavAccountaddress](#eavaccountaddress)|custom|Custom data.|No|
|_boolean_|defaultAddress|is this the default address of the account|Yes|
|Map<[ContactTypeType](#contacttypetype),[Contact](#contact)>|defaultContacts|Default contacts|Yes|
|_boolean_|defaultForType|Default for the account type.|No|
|[ApiObjectReference](#apiobjectreference)|deviatingDeliveryMethodRef|Deviating delivery method.|No|
|[ApiObjectReference](#apiobjectreference)|deviatingDeliveryTermRef|Deviating delivery terms.|No|
|[ApiObjectReference](#apiobjectreference)|deviatingPaymentMethodRef|Deviating payment method.|No|
|[ApiObjectReference](#apiobjectreference)|deviatingPaymentTermRef|Deviating payment terms.|No|
|[EN16931Profile](#en16931profile)|en16931Profile|EN16931 profile.|No|
|_string_|eoriNumber|EORI number.|No|
|_string_|globalLocationNumber|GLN/ILN as location identifier for this address|No|
|_string_|homepageUrl|Homepage URL|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|languageCode|Address language.|No|
|_number_|latitude|latitude|No|
|_number_|longitude|Longitude|No|
|[ApiObjectReference](#apiobjectreference)|manufacturerRef|Associated manufacturer.|No|
|_string_|name1|Name1|No|
|_string_|name2|Name2|No|
|_string_|name3|Name3|No|
|_string_|parcelProvider|Parcel provider|No|
|_string_|parcelStation|Parcel station|No|
|_string_|parcelStationCustomerNumber|Parcel station customer number|No|
|_string_|postOfficeBox|Post office box|No|
|_string_|postcode|Postcode|No|
|[ApiObjectReference](#apiobjectreference)|regionRef|Region|No|
|_string_|remark|Special remark.|No|
|[ApiObjectReference](#apiobjectreference)|salutationRef|salutation for this address|No|
|_string_|street|Street|No|
|_string_|streetAddressNumber|Street address number|No|
|[TaxIdVerificationState](#taxidverificationstate)|taxIdVerificationState|State of the last validation of the tax id number/ UST-ID-Nr.?|Yes|
|_string_|taxIdentificationNumber|Tax identification number (VAT ID).|No|
|[ApiCreatableReference](#apicreatablereference)|titleRef|Title|No|
|Array<[ApiCreatableReference](#apicreatablereference)>|types|the kind of usages for this address|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## AccountBankdetail

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|accountFrom|account from, if differs from account-address|No|
|_boolean_|active|Is active?|Yes|
|_string_|bankCity|city of the bank|No|
|_string_|bankName|name of the bank|No|
|_string_|bankPostCode|post-code of the bank|No|
|_string_|bic|BIC|No|
|_boolean_|defaultBank|Is default bank?|No|
|_string_|iban|IBAN|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[TaxPerformanceLocationType](#taxperformancelocationtype)|mainBankAccountType|Tax performance location type for which this is the main bank account.|No|
|_string_|originInfo|origin info|No|
|[AccountBankdetail$OriginType](#accountbankdetailorigintype)|originType|origin type|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## AccountBankdetail$OriginType

| Value | Description |
| :---- | :---------- |
|FRONTEND||
|IMPORT||


## AccountBillingType

| Value | Description |
| :---- | :---------- |
|GROSS||
|NET||


## AccountListing

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accountRef|Address.|No|
|[EavAccountlisting](#eavaccountlisting)|custom|Custom field.|No|
|_boolean_|customerListed|Is the customer listed?|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|manufacturerListed|Is the manufacturer listed?|No|
|[ApiObjectReference](#apiobjectreference)|salesChannelRef|Sales channel.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## AccountLoanValue

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|accountId|Account.|No|
|_number_|currentDocumentLoan|Current document amount.|No|
|_number_|currentLoan|Current loan.|No|
|_number_|exceededLoan|Credit amount exceeded.|No|
|_number_|maximalLoan|Credit limit.|No|
|_number_|nonInvoicedDocumentLoan|Amount from orders.|No|
|_number_|payablesSum|Amount from payables (negative).|No|
|_number_|receivableLoan|Amount from receivables.|No|
|_number_|remainingLoan|Remaining amount until the credit limit is reached.|No|
|_number_|unconsideredAmount|Amount not taken into account.|No|



## AccountManufacturer

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|active true/false|Yes|
|_boolean_|forcedRecommendedRetailPrice|Is the recommended retail price mandatory?|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|Array<[AccountManufacturerDescription](#accountmanufacturerdescription)>|labels|Descriptions.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## AccountManufacturerDescription

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|description|Description.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Label.|No|
|_string_|languageCode|Description language.|No|
|_string_|manufacturerUrl|Manufacturer URL.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## AccountOrderStackProcessingType

| Value | Description |
| :---- | :---------- |
|ACCORDING_TO_CRITERIA||
|ONLY_FULL_ORDER||
|ONLY_FULL_ORDER_LINES||
|AVAILABLE_QUANTITIES||
|NO_PROCESSING||
|FULL_ORDER_LINES_MAX_TWO_PARTIAL_DELIVERIES||
|AVAILABLE_QUANTITIES_MAX_TWO_PARTIAL_DELIVERIES||
|FULL_ORDER_LINES_MAX_THREE_PARTIAL_DELIVERIES||
|AVAILABLE_QUANTITIES_MAX_THREE_PARTIAL_DELIVERIES||
|AVAILABLE_QUANTITIES_FINISH_ORDER||


## AccountPerson

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is this active?|Yes|
|_string_|comment|Comment.|No|
|Array<[Contact](#contact)>|contacts|List of contacts|No|
|[EavAccountperson](#eavaccountperson)|custom|Custom data.|No|
|[ScriptingDate](#scriptingdate)|dateOfBirth|Date of birth|No|
|Map<[ContactTypeType](#contacttypetype),[Contact](#contact)>|defaultContacts|Default contacts|Yes|
|_boolean_|defaultPerson|Default contact person.|Yes|
|_string_|firstName|First name|No|
|[PersonGenderType](#persongendertype)|gender|Gender|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ScriptingDate](#scriptingdate)|initialContactAt|Initial contact at.|No|
|[ApiCreatableReference](#apicreatablereference)|initialContactTypeRef|First contact type for this account person|No|
|_string_|jobArea|Job area|No|
|[ApiCreatableReference](#apicreatablereference)|jobTypeRef|jobType|No|
|_string_|label|Label.|No|
|_string_|lastName|Lastname|No|
|_string_|locale|Locale|No|
|_string_|middleName|Middle name|No|
|_string_|remark|Special remark.|No|
|[ApiObjectReference](#apiobjectreference)|salutationRef|salutation for this person|No|
|[Long](#long)|sortOrder|Sort order.|No|
|Array<[TagDto](#tagdto)>|tags|List of tags|No|
|[ApiCreatableReference](#apicreatablereference)|titleRef|Title|No|
|[ApiObjectReference](#apiobjectreference)|userRef|Assigned user (for the own account).|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## AccountRelation

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|comment|Comment.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ApiObjectReference](#apiobjectreference)|relatedAccountRef|Related account|No|
|[ApiCreatableReference](#apicreatablereference)|relationTypeRef|Relation type|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## AccountType

| Value | Description |
| :---- | :---------- |
|CUSTOMER||
|SUPPLIER||
|MANUFACTURER||
|SERVICE_PROVIDER||
|MERCHANT||
|SALES_AGENT||
|COMPANY||
|PROSPECTIVE||


## AccountZoneId

| Value | Description |
| :---- | :---------- |
|ACT||
|AET||
|AGT||
|ART||
|AST||
|BET||
|BST||
|CAT||
|CNT||
|CST||
|CTT||
|EAT||
|ECT||
|IET||
|IST||
|JST||
|MIT||
|NET||
|NST||
|PLT||
|PNT||
|PRT||
|PST||
|SST||
|VST||
|EST||
|MST||
|HST||


## AdditionalParameter

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|key|key for this parameter|No|
|_object_|value|value for this parameter|No|



## ApiCreatableReference

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|description|a short description|Yes|
|[Long](#long)|id|Identifier|No|
|_string_|label|a label|No|



## ApiObjectReference

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Active.|Yes|
|_string_|description|a short description|Yes|
|[Long](#long)|id|Identifier|No|
|_string_|label|a label|Yes|



## Article

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|active|Yes|
|_boolean_|addToParcelContent|Article will be added to content of created parcels.|No|
|_string_|alternativeName|alternative name of this product|No|
|[ArticleAssetInformation](#articleassetinformation)|articleAssetInformation|Information about the connection between the asset and the Article.|No|
|[ArticleAvailabilityDetermination](#articleavailabilitydetermination)|availabilityDetermination|Options for calculating the availability.|No|
|_boolean_|availableAlone|Is the article deliverable on its own?|No|
|_boolean_|baseArticle|Is this the product's base article?|No|
|_number_|baseCapacity|base capacity|No|
|[UnitTypeReference](#unittypereference)|baseCapacityUnit|base capacity unit|No|
|_number_|basePriceUnit|Base price unit.|No|
|_number_|capacity|capacity|No|
|[UnitTypeReference](#unittypereference)|capacityUnit|capacity unit|No|
|_boolean_|cashDiscountable|Is this article eligible for the payment discount?|No|
|_boolean_|commissionable|Is this article eligible for commission?|No|
|[ApiObjectReference](#apiobjectreference)|contingentArticleRef|Quota article.|No|
|[ApiObjectReference](#apiobjectreference)|costDistributionSchemaRef|Schema to distribute the costs of this article onto other purchase lines.|No|
|[CountryReference](#countryreference)|countryOfOriginRef|Country code|No|
|[EavArticle](#eavarticle)|custom|Product custom data|No|
|_string_|customsTariffNumber|Customs tariff number.|Yes|
|[DangerousGoodInformation](#dangerousgoodinformation)|dangerousGoodInformation|Dangerous goods information.|No|
|_boolean_|dangerousGoods|The article is dangerous goods.|No|
|_number_|defaultFabricationCost|Predefined production costs.|No|
|_boolean_|deliverable|Is the article still deliverable?|No|
|[ApiObjectReference](#apiobjectreference)|deliveryMethodRef|reference to DeliveryMethod|No|
|_string_|description|description of this product|No|
|_boolean_|determineAvgPurchasePrice|Should the average purchase price be calculated?|No|
|_boolean_|disassemblyOnGoodsArrivalDefault|Default for fabrication articles whether they get disassembled into their components on goods arrival.|No|
|[ApiObjectReference](#apiobjectreference)|discountGroupRef|Discount group.|No|
|_boolean_|discountable|Is this article eligible for discount?|No|
|[DropShippingPolicy](#dropshippingpolicy)|dropShippingPolicy|Drop shipping policy.|No|
|[ArticleSerialExpiryDateType](#articleserialexpirydatetype)|expiryDateType|Expiry date type.|No|
|_boolean_|fabrication|Fabrication.|No|
|[FabricationOfComponents](#fabricationofcomponents)|fabricationOfComponents|Component fabrication.|No|
|_boolean_|forcedRecommendedRetailPrice|Is the recommended retail price mandatory?|No|
|_boolean_|freelyPickable|Freely pickable.|No|
|[Article$Metric](#articlemetric)|grossMetric|weight and size inc. packaging|No|
|_number_|grossSalesPrice|gross sales prices|No|
|_number_|grossVolumeInCubicMeters|gross Volume in cubic meters|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|Array<[ArticleIdentifier](#articleidentifier)>|identifiers|all (external) product numbers (SKU, EAN, ...)|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_number_|initialAvgPurchasePrice|Average purchase price (initial value).|No|
|_number_|initialLastPurchasePrice|Last purchase price (initial value).|No|
|_string_|languageCode|Restriction to a country.|No|
|_boolean_|listed|Should the article be listed?|No|
|[EavArticleListing](#eavarticlelisting)|listingCustom|Product custom data|No|
|[EavArticleListingDescription](#eavarticlelistingdescription)|listingDescriptionCustom|description custom data|No|
|[Long](#long)|listingId|Listing identifier.|No|
|[ListingState](#listingstate)|listingState|Current listing state.|Yes|
|[ScriptingDateTime](#scriptingdatetime)|listingStateChangeTime|Last listingState update.|Yes|
|_boolean_|lotOnlyRequiredWhenBookedToSalesStorage|A lot must be assigned when booking into a sales storage (for serial types LOT and BEST_BEFORE).|No|
|_string_|manufacturerArticleNumber|Article number.|No|
|[ApiObjectReference](#apiobjectreference)|manufacturerRef|Manufacturer.|No|
|_boolean_|mergeable|is this product mergeable to another package-variant|No|
|_number_|minimumRemainingDaysBeforeExpiryDateForGoodsIssued|Minimum remaining shelf life outgoing (days): minimum remaining shelf life in days an article must still have when sold.|No|
|_number_|minimumRemainingDaysBeforeExpiryDateOnGoodsReceipt|Minimum remaining shelf life incoming (days): minimum remaining shelf life in days an article must still have when booked into a sales storage.|No|
|_string_|name|name of this product|No|
|_boolean_|needsAssessmentOnlyOnReservationBasis|Demand determination based on reservations only.|No|
|[Article$Metric](#articlemetric)|netMetric|weight and size w.o. packaging|No|
|_number_|netSalesPrice|net sales prices|No|
|_string_|note|Note.|No|
|_string_|number|unique product number|No|
|[ApiObjectReference](#apiobjectreference)|onGoodsArrivalConvertIntoBundleArticleRef|Dissolution into container articles on incoming goods.|No|
|_boolean_|onlyManualFabrication|Manual fabrication only.|No|
|_boolean_|permissibleForOrderProposal|Eligible for inclusion in order proposals.|No|
|[ArticlePickingType](#articlepickingtype)|pickingType|Allowed types of picking.|No|
|[ArticlePriceBase](#articlepricebase)|priceBase|Price base.|No|
|_string_|priceLookUpCode|Price look-up code (PLU).|No|
|[ArticlePrintLabelSettings](#articleprintlabelsettings)|printLabelSettings|Label printing settings.|No|
|_boolean_|printWarningIfNoContingentAvailable|Only for quota articles: should the billing print a note that no quota is available?|No|
|[ApiObjectReference](#apiobjectreference)|productGroupRef|reference to Product Group|No|
|[ApiObjectReference](#apiobjectreference)|productRef|reference to Product|No|
|[ProductType](#producttype)|productType|type of this article|No|
|[UnitTypeReference](#unittypereference)|productUnit|unit-type of this product|No|
|_boolean_|purchasable|is this product purchasable|No|
|_string_|remark|Special remark.|No|
|[ApiObjectReference](#apiobjectreference)|responsibleUserRef|Responsible user.|No|
|_boolean_|returnable|Is this returnable?|No|
|_number_|salesUnit|Sales unit.|No|
|_boolean_|sellable|is this product sellable|No|
|_boolean_|sellableWithoutStock|is this product sellable without any quantity at the stock|No|
|[ArticleSerialNumberLabelingType](#articleserialnumberlabelingtype)|serialNumberLabelingType|Serial number labeling type.|No|
|[ArticleSerialType](#articleserialtype)|serialType|serial-type of this article|No|
|_boolean_|shippingLabelPrinting|Shipping label printing.|No|
|_boolean_|solvable|is this product solvable to another package-variant|No|
|_string_|storageInfo|Kommissionierungshinweis|No|
|Array<[TagDto](#tagdto)>|tags|Product tags.|No|
|_number_|targetTradingMargin|Target trading margin.|No|
|_boolean_|taxLiabilityReversed|Is the tax liability reversed under §13b UStG?|No|
|[ApiObjectReference](#apiobjectreference)|taxSchemaRef|reference to TaxSchema|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|_number_|warrantyInMonths|Warranty in months.|No|
|_number_|workUnitInMinutes|Work unit in minutes.|No|



## Article$Metric

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[UnitTypeReference](#unittypereference)|sizeUnit|size unit|No|
|_number_|sizeX|size|No|
|_number_|sizeY|size|No|
|_number_|sizeZ|size|No|
|_number_|weight|weight|No|
|[UnitTypeReference](#unittypereference)|weightUnit|weight unit|No|



## ArticleAssetInformation

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[AssetCreateOnDocumentCategory](#assetcreateondocumentcategory)|createAssetOnDocumentCategory|Create the asset for this document category.|No|
|_boolean_|createAssetOnSale|Create the asset automatically on sale.|No|
|_boolean_|createAssetOnStorageEntry|Create assets automatically on stock receipt.|No|
|[AssetType](#assettype)|createWithAssetType|Asset type to create.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ArticleAvailabilityDetermination

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ArticleAvailabilityDetermination$Operation](#articleavailabilitydeterminationoperation)|inPicking|How quantities in picking are handled.|No|
|[ArticleAvailabilityDetermination$Operation](#articleavailabilitydeterminationoperation)|inStock|How the stock is handled.|No|
|[ArticleAvailabilityDetermination$Operation](#articleavailabilitydeterminationoperation)|ordered|How ordered quantities are handled.|No|
|[ArticleAvailabilityDetermination$Operation](#articleavailabilitydeterminationoperation)|reporting|How reorder levels are handled.|No|
|[ArticleAvailabilityDetermination$Operation](#articleavailabilitydeterminationoperation)|reserved|How reserved quantities are handled.|No|



## ArticleAvailabilityDetermination$Operation

| Value | Description |
| :---- | :---------- |
|IGNORE||
|ADD||
|SUBTRACT||


## ArticleBundleConversionInfo

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ProductArticleRef](#productarticleref)|articleRef|Article the information here belongs to.|No|
|Array<[ArticleConversionRatio](#articleconversionratio)>|dissolveRatios|Possible targets for the dissolution.|No|
|Array<[ArticleConversionRatio](#articleconversionratio)>|mergeRatios|Possible targets for the merging.|No|



## ArticleConversionRatio

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ProductArticleRef](#productarticleref)|articleRef|Article.|No|
|_number_|factor|Factor.|No|
|[UnitTypeReference](#unittypereference)|sourceUnitTypeRef|Source unit.|No|



## ArticleCustomer

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|accountDisplayName|Account display name.|Yes|
|[Long](#long)|accountId|Referenced Customer-Account|No|
|_boolean_|active|Is this active?|No|
|[Long](#long)|articleId|Referenced Article|No|
|_string_|articleName|Referenced Article name|No|
|_string_|articleNumber|Article number.|Yes|
|[ArticlePrintLabelSettings](#articleprintlabelsettings)|customerPrintLabelSettings|Label printing settings.|No|
|_number_|defaultGrossPrice|Default gross price.|No|
|_number_|defaultNetPrice|Default net price.|No|
|_string_|deviatingArticleDescription|Deviating product description.|No|
|_string_|deviatingArticleIdentifier|Deviating product identifier (e.g. barcode).|No|
|_string_|deviatingArticleName|Deviating product name.|No|
|_string_|deviatingArticleNumber|Deviating product number.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|lockedForCustomer|Is the product blocked for the customer?|No|
|[ArticleCustomerPriceDetermination](#articlecustomerpricedetermination)|priceDetermination|Price determination type.|No|
|Array<[ProductPrice](#productprice)>|productPrices|Customer prices.|Yes|
|_boolean_|useDeviatingArticleDescription|Should the deviating product description be used (e.g. in documents)?|No|
|_boolean_|useDeviatingArticleIdentifier|Should the deviating product identifier be used (e.g. when scanning)?|No|
|_boolean_|useDeviatingArticleName|Should the deviating product name be used (e.g. in documents)?|No|
|_boolean_|useDeviatingArticleNumber|Should the deviating product number be used (e.g. in documents)?|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ArticleCustomerPriceDetermination

| Value | Description |
| :---- | :---------- |
|DEFAULT||
|SPECIAL||
|ONLY_DEFAULT_PRICE||


## ArticleIdentifier

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|defaultArticleIdentifier|Is this the default article identifier?|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|name|identifier type|No|
|_string_|value|identifier|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ArticleListing

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ArticleListing$WithDefaults_String](#articlelistingwithdefaults_string)|alternativeName|alternative name of this article|No|
|Array<[ApiObjectReference](#apiobjectreference)>|categoryRefs|Categories this listing is assigned to.|No|
|[EavArticleListing](#eavarticlelisting)|custom|custom data|No|
|_number_|customLowestPriceGross|Lowest gross price of the last 30 days (user-defined input).|No|
|_number_|customLowestPriceNet|Lowest net price of the last 30 days (user-defined input).|No|
|[ArticleListing$WithDefaults_String](#articlelistingwithdefaults_string)|description|description of this article|No|
|[ArticleListing$CustomFieldWithDefaults](#articlelistingcustomfieldwithdefaults)|descriptionCustom|description custom data|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[ArticleListing$WithDefaults_List_ArticleIdentifier](#articlelistingwithdefaults_list_articleidentifier)|identifiers|all (external) article numbers (SKU, EAN, ...)|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|listed|Should the article be listed?|No|
|[ListingState](#listingstate)|listingState|Current listing state.|Yes|
|[ScriptingDateTime](#scriptingdatetime)|listingStateChangeTime|Last listingState update.|Yes|
|[ArticleListing$WithDefaults_String](#articlelistingwithdefaults_string)|name|name of this article|No|
|_number_|proposedLowestPriceGross|Lowest gross price of the last 30 days (determined by the system).|Yes|
|_number_|proposedLowestPriceNet|Lowest net price of the last 30 days (determined by the system).|Yes|
|[ApiObjectReference](#apiobjectreference)|salesChannelRef|Sales channel.|No|
|_boolean_|sellableWithoutStock|is this product sellable without any quantity at the stock|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ArticleListing$CustomFieldWithDefaults

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[EavArticleListingDescription](#eavarticlelistingdescription)|defaultValue|Default sales channel value.|Yes|
|[EavArticleListingDescription](#eavarticlelistingdescription)|value|Sales channel value.|No|



## ArticleListing$WithDefaults_List_ArticleIdentifier

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|Array<[ArticleIdentifier](#articleidentifier)>|defaultValue|Default sales channel value.|Yes|
|Array<[ArticleIdentifier](#articleidentifier)>|value|Sales channel value.|No|



## ArticleListing$WithDefaults_String

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|defaultValue|Default sales channel value.|Yes|
|_string_|value|Sales channel value.|No|



## ArticlePickingType

| Value | Description |
| :---- | :---------- |
|ACCORDING_TO_TEMPLATE||
|PICKING_ALLOWED||
|PICKING_NOT_ALLOWED||
|ONLY_SINGLE_ORDER_PICKING_ALLOWED||
|ONLY_COLLECTIVE_ORDER_PICKING_ALLOWED||


## ArticlePriceBase

| Value | Description |
| :---- | :---------- |
|NET_PRICE||
|GROSS_PRICE||


## ArticlePrintLabelCalculationMode

| Value | Description |
| :---- | :---------- |
|NO_LABEL||
|FIXED_AMOUNT||
|QUANTITY_TIMES_AMOUNT||
|QUANTITY_PER_PACKAGING_UNIT||
|QUANTITY_TIMES_AMOUNT_AND_PACKAGING_QUANTITY||


## ArticlePrintLabelSettings

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|id|Unique identifier of the Object|No|
|[ArticlePrintLabelCalculationMode](#articleprintlabelcalculationmode)|incomingCalculationMode|Incoming goods: print quantity determination.|No|
|_number_|incomingPrintQuantity|Incoming goods: print quantity.|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ArticlePrintLabelCalculationMode](#articleprintlabelcalculationmode)|outgoingCalculationMode|Outgoing goods: print quantity determination.|No|
|_number_|outgoingPrintQuantity|Outgoing goods: print quantity.|No|
|[ApiObjectReference](#apiobjectreference)|report|Label report.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ArticleSerialExpiryDateType

| Value | Description |
| :---- | :---------- |
|NONE||
|BEST_BEFORE_DATE||
|EXPIRATION_DATE||


## ArticleSerialNumber

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|articleRef|Article.|No|
|[EavArticleserialnumber](#eavarticleserialnumber)|custom|Serial number custom field.|No|
|[ScriptingDate](#scriptingdate)|expiryDate|Expiry date.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|_boolean_|ignoreExpiryDateOnStockBooking|Ignore expiry date on stock booking|Yes|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|note|Note.|No|
|_string_|serialNumber1|Serial number 1.|No|
|_string_|serialNumber2|Serial number 2.|No|
|_string_|udi|Unique Device Identifier (UDI)|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ArticleSerialNumberLabelingType

| Value | Description |
| :---- | :---------- |
|MANUAL||
|AUTOMATIC_ON_SUPPLIER_ORDER||
|AUTOMATIC_ON_SUPPLIER_DELIVERY||


## ArticleSerialType

| Value | Description |
| :---- | :---------- |
|NONE||
|SERIAL_NUMBER||
|LOT||
|BEST_BEFORE||
|DOUBLE_SERIAL_NUMBER||


## ArticleStorage

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleId|Product whose storage information is returned here.|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_number_|minimumStock|Minimum stock.|No|
|_number_|orderedQuantity|Ordered quantity.|Yes|
|Array<[StorageBinRef](#storagebinref)>|presetStorageBinRefs|Predefined storage bins.|No|
|_number_|quantityInFabrication|Current quantity in fabrication.|Yes|
|_number_|quantityInPicking|Current quantity in picking.|Yes|
|_number_|quantityInStock|Stock in the storage.|Yes|
|_number_|reorderPoint|Reorder level.|No|
|_number_|replenishmentFrom|Replenish from.|No|
|_number_|replenishmentOn|Replenish to.|No|
|_number_|reservedQuantity|Reserved quantity.|Yes|
|_number_|stockAvailable|Available quantity in the storage according to the configured availability determination.|Yes|
|_string_|storageInfo|Picking remark.|No|
|_string_|storageLocation|Storage location.|No|
|[ApiObjectReference](#apiobjectreference)|storageRef|Storage whose information is returned here.|No|
|_number_|targetStock|Target stock.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|_number_|virtualStockAmount|Current "virtual" stock (if larger containers were dissolved into this one).|Yes|
|_number_|virtualStockAvailable|Current "virtual" available quantity (if larger containers were dissolved into this one).|Yes|
|_boolean_|withStorageBins|Does this storage use storage bins?|Yes|



## ArticleSupplier

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|accountDisplayName|Account display name.|Yes|
|[Long](#long)|accountId|Referenced Supplier-Account|No|
|_boolean_|active|Is this active?|No|
|[Long](#long)|articleId|Referenced Article|No|
|_string_|articleName|Referenced Article name|No|
|_string_|articleNumber|Article number.|Yes|
|_number_|defaultGrossPrice|Default gross price.|No|
|_number_|defaultNetPrice|Default net price.|No|
|_number_|deliveryTime|Delivery time in (working) days.|No|
|[ApiObjectReference](#apiobjectreference)|discountGroupRef|Discount group.|No|
|_boolean_|dropShippingAllowed|Indicates whether drop shipping is allowed.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|mainSupplier|Main supplier.|No|
|_number_|minimumOrderQuantity|Minimum order quantity.|No|
|_boolean_|orderOnComponentBase|Should assemblies be ordered on a component basis?|No|
|[UnitTypeReference](#unittypereference)|orderUnit|Order unit type.|No|
|_number_|packagingUnit|Packaging unit.|No|
|Array<[ProductPrice](#productprice)>|productPrices|Supplier prices.|Yes|
|[UnitTypeReference](#unittypereference)|productUnit|Unit type.|No|
|_number_|purchaseUnit|Purchase unit.|No|
|_string_|supplierArticleDescription|Deviating product description.|No|
|_string_|supplierArticleIdentifier|Deviating product identifier (e.g. barcode).|No|
|_string_|supplierArticleName|Deviating product name.|No|
|_string_|supplierArticleNumber|Deviating product number.|No|
|[ArticlePrintLabelSettings](#articleprintlabelsettings)|supplierPrintLabelSettings|Label printing settings.|No|
|_number_|supplierReportingStock|Supplier reorder level.|No|
|[ApiObjectReference](#apiobjectreference)|taxSchemaRef|Tax schema used for purchases from this supplier instead of the article's tax schema|No|
|_boolean_|useSupplierArticleDescription|Should the deviating product description be used (e.g. in documents)?|No|
|_boolean_|useSupplierArticleIdentifier|Should the deviating product identifier be used (e.g. when scanning)?|No|
|_boolean_|useSupplierArticleName|Should the deviating product name be used (e.g. in documents)?|No|
|_boolean_|useSupplierArticleNumber|Should the deviating product number be used (e.g. in documents)?|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## AssemblyComponentReturnLine

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|Array<[RequestDocumentLineBooking](#requestdocumentlinebooking)>|bookings|Bookings for the component.|No|
|_number_|quantity|Returned quantity.|No|
|[Long](#long)|returnCauseId|Return cause identifier.|No|
|[Long](#long)|sourceComponentId|Component identifier in the assembly source line.|No|
|[Long](#long)|sourceLineId|Assembly source line identifier.|No|



## Asset

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accountAddressRef|Additional address.|No|
|[ApiObjectReference](#apiobjectreference)|accountRef|Asset holder.|No|
|_boolean_|active|active|Yes|
|[ApiObjectReference](#apiobjectreference)|articleRef|Article.|No|
|[ApiObjectReference](#apiobjectreference)|billingAddressRef|Billing address.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|childAssetRefs|Associated assets.|Yes|
|[ApiObjectReference](#apiobjectreference)|contractRef|Contract.|No|
|[EavAsset](#eavasset)|custom|Asset custom fields.|No|
|_string_|freeSerialNumber|Freely enterable serial number or best-before date.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Asset label.|No|
|_string_|note|Note.|No|
|_string_|number|Asset number.|No|
|[ApiObjectReference](#apiobjectreference)|parentAssetRef|Parent asset.|No|
|[ArticleSerialNumber](#articleserialnumber)|serialNumber|Serial number.|No|
|Array<[TagDto](#tagdto)>|tags|Asset tags.|No|
|[ApiObjectReference](#apiobjectreference)|typeRef|Asset type.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|[ScriptingDate](#scriptingdate)|warrantyEndDate|Warranty end.|No|
|[ScriptingDate](#scriptingdate)|warrantyStartDate|Warranty start.|No|



## AssetCreateOnDocumentCategory

| Value | Description |
| :---- | :---------- |
|CUSTOMER_DELIVERY||
|CUSTOMER_INVOICE||


## AssetType

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is this active?|Yes|
|Array<[ApiObjectReference](#apiobjectreference)>|formRefs|Forms (additional field groups) that can be filled in tasks for assets of this type|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Label.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## BankPaymentType

| Value | Description |
| :---- | :---------- |
|MONEY_TRANSFER||
|REALTIME_MONEY_TRANSFER||
|SEPA_CORE_DIRECT_DEBIT||
|SEPA_B2B_DIRECT_DEBIT||
|CLEARING||
|CLEARING_WITH_PREDECESSOR_DOCUMENT||
|FACTORING||
|OTHER||


## BatchScriptingContext$BatchScriptImportSession
### Description
Information for use within an import run


## BillingType

| Value | Description |
| :---- | :---------- |
|GROSS||
|NET||


## BulkTransferRequestApi

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|createReportAfterTransfer|Should a report be created after the transfer?|No|
|Array<[StockTransferApi](#stocktransferapi)>|stockTransfers|Contains the instructions for the transfers.|No|



## BulkTransferResult

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ScriptingDate](#scriptingdate)|date|Booking date.|No|
|[Long](#long)|reportId|When the report was requested in the request, the identifier from the DMS is returned here.|No|
|Array<[StockTransferResult](#stocktransferresult)>|stocks|Storage bin stocks changed by the stock booking.|No|



## BundleSchema

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[UnitTypeReference](#unittypereference)|baseTypeRef|Schema base unit.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Name.|No|
|[Long](#long)|productId|Product this schema belongs to.|Yes|
|Array<[BundleUnitTypeRatio](#bundleunittyperatio)>|ratios|Conversions for the associated product articles.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## BundleUnitTypeRatio

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[UnitTypeReference](#unittypereference)|baseUnitTypeRef|Unit type.|No|
|_number_|factor|Factor.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[UnitTypeReference](#unittypereference)|relationUnitTypeRef|Relation unit type.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## BusinessRelationType

| Value | Description |
| :---- | :---------- |
|B2B||
|B2C||
|B2G||


## BuyerReferenceOrigin

| Value | Description |
| :---- | :---------- |
|FROM_BILLING_ADDRESS||
|FROM_DEFAULT_ADDRESS||
|USER_DEFINED||


## CalculateFreightChargesFromType

| Value | Description |
| :---- | :---------- |
|CHARGES_FROM_ORDER||
|RECALCULATE||


## CalculateFreightChargesWithType

| Value | Description |
| :---- | :---------- |
|EVERY_SHIPPING||
|FIRST_SHIPPING||


## CalculationMode

| Value | Description |
| :---- | :---------- |
|HORIZONTAL||
|VERTICAL||


## CalculationModeOrigin

| Value | Description |
| :---- | :---------- |
|FROM_BILLING_ADDRESS||
|FROM_DEFAULT_ADDRESS||
|FROM_ACCOUNT||
|FROM_SALES_CHANNEL||
|FROM_DOCUMENT_PARAMS||
|USER_DEFINED||


## CallOffContractState

| Value | Description |
| :---- | :---------- |
|OPEN||
|FULFILLED||
|EXPIRED||
|CLOSED||


## CashJournalWithdrawalMode

| Value | Description |
| :---- | :---------- |
|FULL||
|BALANCE||
|MANUAL||
|NONE||


## CommissionAssignment

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accountRef|Account.|No|
|_boolean_|appliesWithoutSalesAgentRelation|Article commission applies to the sales agent even if the customer has no relation to this sales agent|No|
|[ApiObjectReference](#apiobjectreference)|articleRef|Article.|No|
|_string_|comment|User comment|No|
|[CommissionBasis](#commissionbasis)|commissionBasis|Basis of a percentage commission: net line value after or before the document discount|No|
|_number_|commissionValue|Commission Value|No|
|[ValueType](#valuetype)|commissionValueType|Commission Value type|No|
|_string_|description|Description|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ApiObjectReference](#apiobjectreference)|productGroupRef|Product Group|No|
|[CommissionQualifier](#commissionqualifier)|qualifier|Qualifier|No|
|[ApiObjectReference](#apiobjectreference)|salesAgentAccountRef|Sales Agent|No|
|[ScriptingDate](#scriptingdate)|validFrom|Valid From|No|
|[ScriptingDate](#scriptingdate)|validUntil|Valid Until|No|
|_string_|valueCurrencyCode|the currency-code IsoAlpha3|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CommissionBasis

| Value | Description |
| :---- | :---------- |
|NET_AFTER_DOCUMENT_DISCOUNT||
|NET_BEFORE_DOCUMENT_DISCOUNT||


## CommissionQualifier

| Value | Description |
| :---- | :---------- |
|SALES||


## CommissionSettlementVariant

| Value | Description |
| :---- | :---------- |
|SETTLEMENT||
|STATEMENT||


## CommonUserType

| Value | Description |
| :---- | :---------- |
|REGULAR||
|SUPPORT||
|SYSTEM||
|LIMITED_WMS||
|LIMITED_POS||
|LIMITED_DASHBOARD||
|LIMITED_AGENT||
|LIMITED_TECHNICIAN||
|APP_BUILTIN_USER||
|LEGACY_DATA||


## Contact

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[EavContact](#eavcontact)|custom|Custom field.|No|
|_boolean_|defaultContact|Is default contact?|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|ctLabel|Contact label|No|
|[ContactTypeType](#contacttypetype)|ctType|Contact type|No|
|[Long](#long)|ctId|Type identifier|No|
|_string_|value|A Value|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ContactTypeType

| Value | Description |
| :---- | :---------- |
|PHONE||
|SOCIAL||
|EMAIL||
|FAX||
|SKYPE||
|MS_TEAMS||
|CUSTOM||
|MOBILE||


## CostDistributionMethod

| Value | Description |
| :---- | :---------- |
|VALUE||
|WEIGHT||
|VOLUME||
|QUANTITY||


## CountryReference

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|id|Country identifier.|No|
|_string_|isoAlpha2|Country ISO Alpha-2 code.|No|
|_string_|isoAlpha3|Country ISO Alpha-3 code.|No|
|_string_|label|Country label.|Yes|



## CreateNewDocumentRequest
### Description
Details for creating a new document

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[EDocumentCategory](#edocumentcategory)|defaultDocumentTypeByCategory|Use the default document type of the category|No|
|[RequestDocument](#requestdocument)|document|Details of the document|No|
|_string_|documentTypeLabel|Document type|No|
|_boolean_|externallyCreated|Marks the document as externally created (externally created document)|No|
|Array<[AdditionalParameter](#additionalparameter)>|parameters|Additional parameters|No|



## CrmActivity

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accountPersonRef|Contact person.|No|
|[ApiObjectReference](#apiobjectreference)|accountRef|Which address this activity belongs to.|No|
|_boolean_|billable|Is this billable?|Yes|
|_number_|billingDiscount|Discount for the billing.|No|
|[ApiObjectReference](#apiobjectreference)|billingDocumentLineRef|Billing document line.|Yes|
|[CrmActivityBillingType](#crmactivitybillingtype)|billingType|Activity billing type.|No|
|_string_|comment|Activity content.|No|
|[CrmObjectRef](#crmobjectref)|crmParent|Which CRM object this activity belongs to.|No|
|[EavCrmactivity](#eavcrmactivity)|custom|CRM activity custom fields.|No|
|_number_|durationInSeconds|Activity duration in seconds.|No|
|_number_|durationToBillInSeconds|Actual duration.|No|
|_boolean_|email|Is the activity an email?|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|internalBilled|Was the activity billed internally?|Yes|
|_string_|notes|Notes.|No|
|_number_|plannedDurationInSeconds|Planned duration.|No|
|[ScriptingDateTime](#scriptingdatetime)|plannedStartDateTime|Planned start time.|No|
|_boolean_|published|Is the activity published?|No|
|[ScriptingDateTime](#scriptingdatetime)|startDateTime|Actual start time.|No|
|_boolean_|system|Is this a system activity?|Yes|
|[CrmActivityType](#crmactivitytype)|type|Activity type.|No|
|[ApiObjectReference](#apiobjectreference)|userRef|Which user this activity belongs to; when NULL it is a system activity.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmActivityBillingType

| Value | Description |
| :---- | :---------- |
|LIKE_TASK||
|UNCLEAR||
|CUSTOMER||
|INTERNAL||
|PLANNED||


## CrmActivityOffHours

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[DayOfWeek](#dayofweek)|dayOfWeek|Day of the week the off-hours apply to.|No|
|[VTime](#vtime)|from|Start time of the off-hours.|No|
|[VTime](#vtime)|to|End time of the off-hours.|No|



## CrmActivityType

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is this active?|Yes|
|_boolean_|billable|Is this billable?|No|
|_boolean_|canBePublished|May the activity be published?|No|
|[CrmActivityBillingType](#crmactivitybillingtype)|defaultBillingType|Default billing type.|No|
|_boolean_|defaultForComments|Is this the default for comments?|No|
|_string_|description|Description.|No|
|_string_|descriptionTemplate|Text for the activity type that is entered in the editor.|No|
|_boolean_|emailArchiving|Is this for "archive email"?|No|
|_boolean_|emailProcessing|Is this for "edit email"?|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Label.|No|
|Array<[CrmActivityOffHours](#crmactivityoffhours)>|offHours|Off-hours per day of the week in which a surcharge applies. At most one entry per day.|No|
|Array<[PossibleUsingType](#possibleusingtype)>|possibleUsingTypes|Possible types where this activity type can be used.|No|
|_number_|sortOrder|Sort order.|No|
|_boolean_|splitBillingOnOverlap|Is the billing split when the activity overlaps with surcharge periods?|No|
|_boolean_|surchargeOnHoliday|Is a surcharge applied on public holidays?|No|
|_boolean_|surchargeOnSaturday|Is a surcharge applied on Saturdays?|No|
|_boolean_|surchargeOnSunday|Is a surcharge applied on Sundays?|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmChecklistItem

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|checked|Is the item "checked"?|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|memo|Checklist item text.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmDeal

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accountRef|Address the task belongs to.|No|
|Array<[CrmParticipant](#crmparticipant)>|additionalParticipantsOfContractor|Additional contractor participants.|No|
|Array<[CrmParticipant](#crmparticipant)>|additionalParticipantsOfCustomer|Additional client participants.|No|
|[ApiObjectReference](#apiobjectreference)|assignedByUserRef|Assigned by.|No|
|[ApiObjectReference](#apiobjectreference)|assignedGroupRef|To be done by the user group (assigned user group).|No|
|[ApiObjectReference](#apiobjectreference)|assignedUserRef|To be done by the user (assigned user).|No|
|_number_|chance|Chance (in percent).|No|
|Array<[CrmObjectRef](#crmobjectref)>|childRefs|Child CRM objects.|No|
|[ApiObjectReference](#apiobjectreference)|closingReasonRef|Closing reason.|No|
|[CrmDealClosingType](#crmdealclosingtype)|closingType|Closing type.|No|
|Array<[DocumentRef](#documentref)>|contractRefs|Contract.|No|
|[EavCrmdeal](#eavcrmdeal)|customField|CRM deal custom fields.|No|
|_string_|description|Note or description.|No|
|_string_|detailedClosingReason|Free or detailed closing reason.|No|
|[ApiObjectReference](#apiobjectreference)|healthRef|Health status.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Task title.|No|
|[ApiObjectReference](#apiobjectreference)|mainResponsibleGroupRef|Responsible user.|No|
|[ApiObjectReference](#apiobjectreference)|mainResponsibleUserRef|Responsible user.|No|
|[ScriptingDateTime](#scriptingdatetime)|nextPlannedContactDate|Next planned contact.|No|
|_string_|notes|Notes.|No|
|_string_|number|Task number.|Yes|
|Array<[ApiObjectReference](#apiobjectreference)>|observerRefs|Observers.|No|
|Array<[CrmObjectRef](#crmobjectref)>|parentRefs|Parent CRM objects.|No|
|[ScriptingDate](#scriptingdate)|plannedClosingDate|Planned closing date.|No|
|_number_|plannedInvestmentSum|Planned investment amount.|No|
|[ScriptingDate](#scriptingdate)|plannedPerformanceDate|Planned performance date.|No|
|[ApiObjectReference](#apiobjectreference)|priorityRef|Task priority.|No|
|_boolean_|processedByWorkflow|Is this in workflow processing?|Yes|
|[ApiObjectReference](#apiobjectreference)|responsibleCustomerPersonRef|Main responsible customer contact person.|No|
|[ApiObjectReference](#apiobjectreference)|salesAgentAccountRef|Sales agent information.|No|
|Array<[DocumentRef](#documentref)>|salesDocumentRefs|Sales documents.|No|
|[ApiObjectReference](#apiobjectreference)|stateRef|Task status.|No|
|Array<[TagDto](#tagdto)>|tags|Tags|No|
|[ApiObjectReference](#apiobjectreference)|topicRef|Topic.|No|
|[ApiObjectReference](#apiobjectreference)|typeRef|Task type.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmDealClosingType

| Value | Description |
| :---- | :---------- |
|POSITIVE||
|NEGATIVE||


## CrmDealTopic

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Active.|Yes|
|_string_|description|Description.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Label.|No|
|_number_|sortOrder|Sort order.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmObjectRef

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|description|Description.|No|
|[Long](#long)|id|Unique identifier.|No|
|_string_|label|Label.|No|
|_string_|number|Number.|No|
|[CrmState](#crmstate)|state|Status.|No|
|[CrmSubType](#crmsubtype)|subType|Sub-Type|No|
|[CrmType](#crmtype)|type|CRM type.|No|



## CrmParticipant

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accountPersonRef|Contact person.|No|
|_string_|description|Description.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmPriority

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[CrmPriorityType](#crmprioritytype)|crmPriorityType|Priority type.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Label.|No|
|[ApiCreatableReference](#apicreatablereference)|portalEnumRef|portalEnum for this priority|No|
|_number_|sortOrder|Sort order.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmPriorityType

| Value | Description |
| :---- | :---------- |
|CRITICAL||
|NORMAL||
|LOW||


## CrmProject

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accountRef|Address the task belongs to.|No|
|[ScriptingDate](#scriptingdate)|actualProjectPeriodFrom|Actual project period (from).|No|
|[ScriptingDate](#scriptingdate)|actualProjectPeriodTo|Actual project period (to).|No|
|Array<[CrmParticipant](#crmparticipant)>|additionalParticipantsOfContractor|Additional contractor participants.|No|
|Array<[CrmParticipant](#crmparticipant)>|additionalParticipantsOfCustomer|Additional client participants.|No|
|_number_|billedTimes|Billed times in seconds.|Yes|
|Array<[CrmChecklistItem](#crmchecklistitem)>|checklist|Checklist: memo and checked.|No|
|Array<[CrmObjectRef](#crmobjectref)>|childRefs|Child CRM objects.|No|
|[ScriptingDate](#scriptingdate)|contractConclusionDate|Contract conclusion date.|No|
|Array<[DocumentRef](#documentref)>|contractRefs|Contract.|No|
|[EavCrmproject](#eavcrmproject)|customField|CRM project custom fields.|No|
|_string_|description|Note or description.|No|
|_number_|effortCommissioned|Total commissioned time in seconds.|No|
|_number_|effortEstimation|Total effort estimation in seconds.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Task title.|No|
|_string_|notes|Notes.|No|
|_string_|number|Task number.|Yes|
|Array<[ApiObjectReference](#apiobjectreference)>|observerRefs|Observers.|No|
|Array<[CrmObjectRef](#crmobjectref)>|parentRefs|Parent CRM objects.|No|
|[ApiObjectReference](#apiobjectreference)|phaseRef|Phase|No|
|[ScriptingDate](#scriptingdate)|plannedProjectPeriodFrom|Planned project period (from).|No|
|[ScriptingDate](#scriptingdate)|plannedProjectPeriodTo|Planned project period (to).|No|
|[ApiObjectReference](#apiobjectreference)|priorityRef|Task priority.|No|
|_boolean_|processedByWorkflow|Is this in workflow processing?|Yes|
|[CrmParticipant](#crmparticipant)|projectManagerOfContractor|Contractor project manager.|No|
|[CrmParticipant](#crmparticipant)|projectManagerOfCustomer|Client project manager.|No|
|Array<[DocumentRef](#documentref)>|purchaseDocumentRefs|Purchase documents.|No|
|_number_|recordedTimes|Recorded times in seconds.|Yes|
|Array<[DocumentRef](#documentref)>|salesDocumentRefs|Sales documents.|No|
|[ApiObjectReference](#apiobjectreference)|stateRef|Task status.|No|
|Array<[TagDto](#tagdto)>|tags|Tags|No|
|[ApiObjectReference](#apiobjectreference)|typeRef|Task type.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmReference

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|reference|Reference.|No|
|[CrmReferenceType](#crmreferencetype)|referenceType|Reference type.|No|



## CrmReferenceType

| Value | Description |
| :---- | :---------- |
|ARTICLE||
|DOCUMENT_LINE||
|OPEN_ITEM||
|ASSET||


## CrmReminder

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|critical|Is this a critical reminder?|No|
|[Long](#long)|crmId|CRM object identifier.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|note|Note on the reminder.|No|
|[ScriptingDateTime](#scriptingdatetime)|remindAt|Reminder time.|No|
|[ApiObjectReference](#apiobjectreference)|userRef|Who is to be reminded?|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmState

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|active|Yes|
|Array<[CrmSubType](#crmsubtype)>|crmSubTypes|Type this state belongs to.|No|
|_string_|description|Description.|No|
|_boolean_|finishState|Is this an end state?|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Label.|No|
|_boolean_|needsCommentOnNegativeFinish|A comment is required on a negative closing.|No|
|_boolean_|needsCommentOnPositiveFinish|A comment is required on a positive closing.|No|
|[ApiCreatableReference](#apicreatablereference)|portalEnumRef|portalEnum for this state|No|
|_boolean_|readyToBill|Is this a "ready for billing" state?|No|
|_number_|sortOrder|Sort order.|No|
|_boolean_|startState|Is this a start state?|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmSubType

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Active.|Yes|
|_string_|description|Description.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|formRefs|Forms (additional field groups) that can be filled in tasks of this type; only allowed for task types|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Label.|No|
|_number_|sortOrder|Sort order.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|_boolean_|withMaterialBooking|may tasks of this sub-type book material?|No|



## CrmTask

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accountRef|Address the task belongs to.|No|
|Array<[CrmTaskParticipant](#crmtaskparticipant)>|additionalParticipantsOfContractor|Additional contractor participants.|No|
|Array<[CrmTaskParticipant](#crmtaskparticipant)>|additionalParticipantsOfCustomer|Additional client participants.|No|
|[ScriptingDateTime](#scriptingdatetime)|appointmentDateTime|Optional appointment (date and time) for the task|No|
|Array<[ApiObjectReference](#apiobjectreference)>|assetRefs|Assets the task refers to|No|
|[ApiObjectReference](#apiobjectreference)|assignedByUserRef|Assigned by.|No|
|[ApiObjectReference](#apiobjectreference)|assignedGroupRef|To be done by the user group (assigned user group).|No|
|[ApiObjectReference](#apiobjectreference)|assignedParticipantRef|To be done by the participant (contact person).|No|
|[ApiObjectReference](#apiobjectreference)|assignedUserRef|To be done by the user (assigned user).|No|
|Array<[DocumentRef](#documentref)>|billingDocumentRefs|Billings.|No|
|[CrmTaskBillingRule](#crmtaskbillingrule)|billingRule|Billing rule.|No|
|[CrmTaskBillingType](#crmtaskbillingtype)|billingType|Billing type.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|blockedByTaskRefs|Blocked by these tasks.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|blocksTaskRefs|Blocks these tasks.|No|
|Array<[CrmChecklistItem](#crmchecklistitem)>|checklist|Checklist: memo and checked.|No|
|Array<[CrmObjectRef](#crmobjectref)>|childRefs|Child CRM objects.|No|
|Array<[DocumentRef](#documentref)>|contractRefs|Contract.|No|
|[EavCrmtask](#eavcrmtask)|customField|CRM task custom fields.|No|
|[DocumentRef](#documentref)|customerOfferRef|Customer offer.|No|
|[DocumentRef](#documentref)|customerOrderRef|Customer order.|No|
|_string_|description|Note or description.|No|
|[ScriptingDateTime](#scriptingdatetime)|dueDateTime|To be done.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|duplicatedByTaskRefs|Duplicated by these tasks.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|duplicatesTaskRefs|Duplicated tasks.|No|
|_number_|effortCommissioned|Commissioned time in seconds.|No|
|_number_|effortEstimation|Effort estimation in seconds.|No|
|_number_|externalBilledTimes|Billed times in seconds (external).|Yes|
|_number_|externalRecordedTimes|Recorded times in seconds (external).|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_number_|internalBilledTimes|Billed times in seconds (internal).|Yes|
|_number_|internalRecordedTimes|Recorded times in seconds (internal).|Yes|
|_number_|kanbanSortOrder|Kanban sort order.|No|
|_string_|label|Task title.|No|
|[ApiObjectReference](#apiobjectreference)|mainResponsibleGroupRef|Responsible user.|No|
|[ApiObjectReference](#apiobjectreference)|mainResponsibleParticipantRef|Responsible participant (contact person).|No|
|[ApiObjectReference](#apiobjectreference)|mainResponsibleUserRef|Responsible user.|No|
|[ApiObjectReference](#apiobjectreference)|materialTargetStorageRef|target Storage for material pickup|No|
|_string_|notes|Notes.|No|
|_string_|number|Task number.|Yes|
|Array<[ApiObjectReference](#apiobjectreference)>|observerRefs|Observers.|No|
|Array<[CrmObjectRef](#crmobjectref)>|parentRefs|Parent CRM objects.|No|
|[ApiObjectReference](#apiobjectreference)|priorityRef|Task priority.|No|
|_boolean_|processedByWorkflow|Is this in workflow processing?|Yes|
|_number_|progress|Progress in percent.|No|
|_boolean_|publish|Should the task be published?|No|
|Array<[DocumentRef](#documentref)>|purchaseDocumentRefs|Purchase documents.|No|
|Array<[CrmReference](#crmreference)>|references|References.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|relatedToTaskRefs|Related to these tasks.|No|
|Array<[CrmReminder](#crmreminder)>|reminders|Reminders.|No|
|[ApiObjectReference](#apiobjectreference)|responsibleCustomerPersonRef|Main responsible customer contact person.|No|
|Array<[DocumentRef](#documentref)>|salesDocumentRefs|Sales documents.|No|
|[ApiObjectReference](#apiobjectreference)|stateRef|Task status.|No|
|Array<[TagDto](#tagdto)>|tags|Tags|No|
|Array<[CrmTaskLine](#crmtaskline)>|taskLines|task lines|No|
|[ScriptingDateTime](#scriptingdatetime)|toBeDoneStartingFrom|To be done from.|No|
|[ApiObjectReference](#apiobjectreference)|typeRef|Task type.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmTaskBillingRule

| Value | Description |
| :---- | :---------- |
|ONLY_COMPLETE||
|ONLY_BILL_WITH_PARENT_TASK||
|ALLOW_ACTIVITIES_INDIVIDUALLY||


## CrmTaskBillingType

| Value | Description |
| :---- | :---------- |
|UNCLEAR||
|CUSTOMER||
|INTERNAL||


## CrmTaskForm

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|assetRef|Asset of the task the form refers to; empty for forms of the task itself|No|
|[ApiObjectReference](#apiobjectreference)|crmTaskRef|Task the form belongs to|No|
|[EavCrmtaskform](#eavcrmtaskform)|customField|Values of the form, stored below the key of the form template|No|
|[ApiObjectReference](#apiobjectreference)|formRef|Form template (additional field group)|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_number_|sortOrder|Sort order within the task|No|
|[CrmTaskFormState](#crmtaskformstate)|state|State of the form|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmTaskFormState

| Value | Description |
| :---- | :---------- |
|CREATED||
|IN_PROGRESS||
|DONE||


## CrmTaskLine

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|articleRef|article reference|No|
|[CrmTaskLineBillingType](#crmtasklinebillingtype)|billingType|billingtype of the line|No|
|[CrmTaskLineCommissionType](#crmtasklinecommissiontype)|commissionType|material availability options|No|
|_string_|description|description|No|
|[ApiObjectReference](#apiobjectreference)|documentLineRef|document-line reference|Yes|
|_boolean_|handedOver|material handed over?|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|label|No|
|[ApiObjectReference](#apiobjectreference)|picklistLineRef|picklist-line reference|Yes|
|_number_|position|position number|No|
|[CrmTaskPositionType](#crmtaskpositiontype)|positionType|Position type of the line.|No|
|_number_|price|price|No|
|Array<[CrmTaskPriceModifier](#crmtaskpricemodifier)>|priceModifiers|price modifiers of this line|No|
|_number_|quantity|quantity|No|
|[ApiObjectReference](#apiobjectreference)|storageRef|reference to the storage|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmTaskLineBillingType

| Value | Description |
| :---- | :---------- |
|LIKE_TASK||
|INDIVIDUAL||


## CrmTaskLineCommissionType

| Value | Description |
| :---- | :---------- |
|DELIVERY_TO_CUSTOMER||
|PICKUP_ON_STORAGE||


## CrmTaskParticipant

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accountPersonRef|Contact person.|No|
|_string_|description|Description.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|observer|Observers.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|_boolean_|vote|Vote.|No|
|_string_|voteComment|Comment on the vote.|No|



## CrmTaskPositionType

| Value | Description |
| :---- | :---------- |
|MATERIAL_LINE||
|SERVICE_LINE||


## CrmTaskPriceModifier

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|calculatedValue|resulting discount or surcharge amount|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[PriceModifierType](#pricemodifiertype)|modifierType|decides whether the value reduces or increases the price|No|
|_string_|name|name of the price modifier|No|
|[DocumentPriceModifier$PriceModifierSourceType](#documentpricemodifierpricemodifiersourcetype)|sourceType|origin of the price modifier|No|
|_number_|value|value of the price modifier|No|
|[ValueType](#valuetype)|valueType|decides whether the value is a percentage or a fixed amount|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## CrmType

| Value | Description |
| :---- | :---------- |
|TASK||
|DEAL||
|PROJECT||


## CrmTypedDocumentRef
### Description
CRM document reference

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[EDocumentQualifier](#edocumentqualifier)|documentQualifier|Document qualifier|Yes|
|[DocumentRef](#documentref)|documentRef|Document reference|Yes|
|[ECrmSpecialDocumentRefType](#ecrmspecialdocumentreftype)|specialRefType|Type of the document reference|Yes|



## CrmTypedDocumentRefList
### Description
List of CRM document references
### Base type
Array<[CrmTypedDocumentRef](#crmtypeddocumentref)>


## CurrencyReference

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|id|Currency identifier.|No|
|_string_|isoAlpha3|Currency ISO Alpha-3 code.|No|
|_string_|label|Currency label.|Yes|
|_string_|symbol|Currency symbol.|Yes|



## Customer

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|accountingNumber|finance account-number of customer|No|
|_boolean_|active|active true/false|Yes|
|[AccountBillingType](#accountbillingtype)|billingType|presetting of billing type|No|
|_boolean_|collectiveBillable|collective billable|No|
|_boolean_|collectiveInvoiceManually|Trigger the collective billing manually only?|No|
|_string_|currencyCode|currency code  IsoAlpha3|No|
|[ApiObjectReference](#apiobjectreference)|customerGroupRef|reference to customer group|No|
|_boolean_|deliveryBlocked|Does the customer have a delivery block?|No|
|[ApiObjectReference](#apiobjectreference)|deliveryMethodRef|reference to the delivery method|No|
|[ApiObjectReference](#apiobjectreference)|deliveryTermRef|reference to the delivery term|No|
|[ScriptingDate](#scriptingdate)|dueDate|Next collective billing due date.|No|
|_string_|dueDateCalculation|Cron expression for calculating the collective billing.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_number_|maxDeliveries|Maximum possible deliveries.|No|
|_number_|maximalLoan|Credit limit.|No|
|[ScriptingDate](#scriptingdate)|nextDueDate|Next due date after the current one.|No|
|_string_|number|number of customer|No|
|_string_|ourNumber|customers number for us|No|
|[ApiObjectReference](#apiobjectreference)|paymentMethodRef|reference to the payment method|No|
|[ApiObjectReference](#apiobjectreference)|paymentTermRef|reference to the payment term|No|
|_string_|performanceCountryCode|country code performance country IsoAlpha3|No|
|[ApiObjectReference](#apiobjectreference)|productPriceGroupRef|reference to product price group|No|
|[ApiObjectReference](#apiobjectreference)|responsibleUserRef|reference to responsible user|No|
|_number_|stackProcessingPriority|Priority for the batch processing.|No|
|[AccountOrderStackProcessingType](#accountorderstackprocessingtype)|stackProcessingType|Option for the batch processing.|No|
|_boolean_|taxable|Taxable or tax free.|No|
|_boolean_|taxableInDestinationCountry|Deliveries to a non-EU country are taxed with the tax of the destination country instead of as a tax-free export, because the own company is registered for VAT there.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DangerousGoodInformation

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|adrNumber|adr identification number|No|
|_string_|classificationCode|classification code|No|
|_string_|description|description|No|
|_number_|hazardousWeight|weight of the hazardous part|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|_string_|identificationClass|identification class|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|packingCode|packing code|No|
|_string_|packingGroup|packing group (I, II, III or blank)|No|
|[RegulationCode](#regulationcode)|regulationCode|regulation code|No|
|[RegulationSet](#regulationset)|regulationSet|regulation Set, e.g. ADR|No|
|_string_|shippingName|shipping name|No|
|_boolean_|subsidiaryRisk|secundary risk of the dangerous good|No|
|_string_|technicalName|technical name|No|
|_string_|transportCategory|transportation category|No|
|[TunnelRestrictionCode](#tunnelrestrictioncode)|tunnelRestrictionCode|tunnel restriction classes|No|
|_string_|unNumber|united nations number (un number)|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DayOfWeek

| Value | Description |
| :---- | :---------- |
|MONDAY||
|TUESDAY||
|WEDNESDAY||
|THURSDAY||
|FRIDAY||
|SATURDAY||
|SUNDAY||


## DealNotificationEventConfig

| Value | Description |
| :---- | :---------- |
|DEAL_CHANGED||
|DEAL_COMMENT_MENTIONED||
|DEAL_CLOSED_LOOSE||
|DEAL_CLOSED_WON||
|DEAL_REMINDER||


## DeliveryMethod

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is this active?|Yes|
|[UnitTypeReference](#unittypereference)|defaultSizeUnit|Default length unit.|No|
|[UnitTypeReference](#unittypereference)|defaultWeightUnit|Default weight unit.|No|
|_number_|deliveryTime|Shipping duration in days.|No|
|_string_|description|description|No|
|_boolean_|forwardEmailToShipper|Pass the email to the shipper.|No|
|_boolean_|forwardPhoneToShipper|Pass the phone number to the shipper.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|_string_|identifier|Barcode.|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|label for this delivery method|No|
|_number_|maxWeightPerParcel|Maximum weight per parcel.|No|
|_number_|minWeightPerParcel|Minimum weight per parcel.|No|
|[DeliveryMethodParcelWeightSource](#deliverymethodparcelweightsource)|parcelWeightSource|Parcel weight source.|No|
|_string_|printDescription|printDescription|No|
|_boolean_|splitIntoNewDocument|Should a line with this delivery method be transferred into a delivery document with this method?|No|
|Array<[DocumentTypeTerm](#documenttypeterm)>|translations|translations|No|
|_Array<string>_|validCountryCodes|Valid country codes.|No|
|[Long](#long)|vdsCarrierId|Shipping provider.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DeliveryMethodParcelWeightSource

| Value | Description |
| :---- | :---------- |
|AUTOMATIC_VIA_DOCUMENT_LINE||
|MANUAL_RECORDING||


## DeliveryTerm

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is this active?|No|
|[CalculateFreightChargesFromType](#calculatefreightchargesfromtype)|calculateFreightChargesFromType|information, how the shipping charges should be calculated|No|
|[CalculateFreightChargesWithType](#calculatefreightchargeswithtype)|calculateFreightChargesWithType|information, when the shipping charges should be calculated|No|
|_number_|codGrossFee|cod gross fee to charge on document|No|
|_number_|codNetFee|cod net fee to charge on document|No|
|Array<[ApiObjectReference](#apiobjectreference)>|deliveryMethodRefs|Delivery methods.|No|
|_string_|description|description|No|
|_number_|freeShippingGrossValue|free shipping gross value|No|
|_number_|freeShippingNetValue|free shipping net value|No|
|_boolean_|freightChargesPerParcel|calculate shipping charges per parcel|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|label for this delivery term|No|
|_string_|languageCode|Account language.|No|
|_string_|printDescription|printDescription|No|
|[ApiObjectReference](#apiobjectreference)|shippingCostArticleRef|Shipping cost article.|No|
|Array<[DocumentTypeTerm](#documenttypeterm)>|translations|translations|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DisassemblyRequest

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleId|Identifier of the fabrication article to disassemble.|No|
|_number_|quantity|Quantity of the fabrication article to disassemble.|No|
|[Long](#long)|serialNumberId|Identifier of the serial number or lot of the fabrication article (mandatory for serial articles).|No|
|[Long](#long)|storageBinId|Identifier of the storage bin the fabrication article is taken from and the components are booked into.|No|



## DmsOutputStream
### Description
Forwards the written data to a document in the DMS

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ShelfFileUploadSession](#shelffileuploadsession)|delegate||No|
|[ShelfFile](#shelffile)|producedFile||No|
|[ShelfCommonMapper](#shelfcommonmapper)|shelfCommonMapper||No|


### Methods

_**getProducedFile**_

After writing has finished: returns the produced file

_Return type:_ [ShelfFile](#shelffile)


## Document

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|accountId|Organizational unit identifier.|No|
|_string_|accountNumber|Account number of the associated organizational unit.|Yes|
|[DocumentAdditionalInfo](#documentadditionalinfo)|additionalInfo|Additional information about decisions in the document context.|Yes|
|[ApiObjectReference](#apiobjectreference)|afterPickingTargetDocumentTypeRef|Target document category after the picking.|No|
|_number_|baseCashDiscountableTotalGrossPrice|Invoice amount eligible for the payment discount in base currency.|No|
|_string_|baseCurrencyCode|Document base currency.|No|
|_number_|baseDepositPaymentAmount|Prepayment amount in base currency.|No|
|_number_|baseTotalDocumentPriceModifier|Price adjustments - document, in base currency.|No|
|_number_|baseTotalGrossPrice|Total price - gross in base currency.|No|
|_number_|baseTotalLinePriceModifier|Price adjustments - document line total, in base currency.|No|
|_number_|baseTotalNetPrice|Total price - net in base currency.|No|
|[ApiObjectReference](#apiobjectreference)|billingAccountRef|Reference to the billing account.|No|
|[DocumentAddress](#documentaddress)|billingAddress|Billing address.|No|
|[BillingType](#billingtype)|billingType|Billing type.|No|
|_string_|buyerReference|Leitweg-ID|No|
|[CalculationMode](#calculationmode)|calculationMode|Calculation mode.|No|
|[CallOffContractState](#calloffcontractstate)|callOffContractState|State of the call-off contract, calculated from closing, contract end and called-off quantities (call-off contract only).|Yes|
|_number_|callOffFulfillment|Fulfillment of the call-off contract in percent. Per line at most the contract quantity counts (call-off contract only).|Yes|
|[ApiCreatableReference](#apicreatablereference)|cancellationReasonRef|Reason why the document has been cancelled|No|
|_number_|cashDiscountableTotalGrossPrice|Total gross amount eligible for the payment discount.|Yes|
|_boolean_|collectiveInvoice|Is this a collective invoice?|No|
|[ScriptingDate](#scriptingdate)|confirmedDeliveryDate|Confirmed delivery date.|No|
|[ScriptingDate](#scriptingdate)|confirmedDeliveryDateEnd|Confirmed delivery end (only when the confirmed delivery date is set).|No|
|[DocumentContractDetail](#documentcontractdetail)|contractDetail|Contract details.|No|
|_string_|currencyCode|Currency (ISO code, Alpha-3).|No|
|[EavDocument](#eavdocument)|custom|Custom fields.|No|
|_string_|customerNumber|Customer number.|Yes|
|[DocumentAddress](#documentaddress)|defaultAddress|Default address.|No|
|[ApiObjectReference](#apiobjectreference)|defaultStorageRef|Default storage for new lines.|No|
|[DocumentAddress](#documentaddress)|deliveryAddress|Delivery address.|No|
|_boolean_|deliveryApproved|Is the document released for delivery?|No|
|[ScriptingDate](#scriptingdate)|deliveryDate|Expected delivery date.|No|
|[ScriptingDate](#scriptingdate)|deliveryDateEnd|Expected delivery end (only when the delivery date is set).|No|
|[ApiObjectReference](#apiobjectreference)|deliveryMethodRef|Reference to the delivery method.|No|
|_number_|deliveryQuantityPackages|Expected number of parcels (information only).|No|
|[ApiObjectReference](#apiobjectreference)|deliveryTermRef|Reference to the delivery term.|No|
|_string_|deliveryText|Additional delivery text.|No|
|_number_|depositPaymentAmount|Agreed deposit amount.|No|
|[ScriptingDate](#scriptingdate)|depositPaymentDate|Agreed deposit date.|Yes|
|[ScriptingDate](#scriptingdate)|documentDate|Document date.|No|
|[DocumentTypeState](#documenttypestate)|documentState|Document state instance.|Yes|
|_string_|documentType|Document type (internal).|Yes|
|[DocumentCategory](#documentcategory)|documentTypeCategory|Document category.|Yes|
|[Long](#long)|documentTypeId|Document type identifier.|Yes|
|_boolean_|dropShipping|Drop shipping.|Yes|
|_boolean_|dropShippingInvoiceApproved|Is the drop shipping document released for invoicing?|Yes|
|[CalculationMode](#calculationmode)|effectiveCalculationMode|Calculation mode actually applied, horizontal as soon as a line has a user defined tax amount|Yes|
|[EN16931Profile](#en16931profile)|en16931Profile|EN16931 profile for electronic invoices.|No|
|_number_|exchangeRate|Exchange rate.|No|
|[ExchangeRateOrigin](#exchangerateorigin)|exchangeRateOrigin|Exchange rate determination origin.|No|
|_string_|externalIdentifier|External identifier.|No|
|_string_|externalNumber|External document number.|No|
|_string_|externalPaymentReference|Payment reference from an external system, e.g. the transaction id of the payment provider.|No|
|[DocumentFabricationDetail](#documentfabricationdetail)|fabricationDetail|Fabrication details.|No|
|_boolean_|forwardEmailToShipper|Pass the email to the shipper.|No|
|_boolean_|forwardPhoneToShipper|Pass the phone number to the shipper.|No|
|_boolean_|frozen|Is the document frozen?|Yes|
|_number_|grossWeight|Total gross weight.|No|
|[UnitTypeReference](#unittypereference)|grossWeightUnit|Total weight unit.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[DocumentImportType](#documentimporttype)|importType|Document import mode.|Yes|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|languageCode|Language.|No|
|Array<[DocumentLine](#documentline)>|lines|Document lines.|No|
|[ApiObjectReference](#apiobjectreference)|locationRef|Location (for fabrication orders).|No|
|[DocumentSupplyType](#documentsupplytype)|mainSupplyType|Predominant supply of a sales document (goods or services). Empty for all other documents. Only taken over from the request if mainSupplyTypeOrigin is USER_DEFINED, then it is required.|No|
|[DocumentSupplyTypeOrigin](#documentsupplytypeorigin)|mainSupplyTypeOrigin|Origin of the main supply type. AUTOMATIC determines it from the document lines, PREDECESSOR takes over the value set by the user in the predecessor of a credit note or cancellation, USER_DEFINED keeps the value set by the user.|No|
|_number_|maxDeliveries|Maximum possible deliveries.|No|
|_string_|number|Document number.|No|
|_string_|orderedBy|Name of the ordering person.|No|
|[ApiObjectReference](#apiobjectreference)|orderedByPersonRef|Ordered by the contact person.|No|
|[ScriptingDate](#scriptingdate)|orderedOn|Order date.|No|
|_string_|ourCustomerNumber|Customer number at the supplier.|Yes|
|[ApiObjectReference](#apiobjectreference)|paymentMethodRef|Reference to the payment method.|No|
|_boolean_|paymentPlan|Is a payment plan present?|No|
|[PaymentTermRef](#paymenttermref)|paymentTermRef|Reference to the payment term.|No|
|_string_|performanceCountryCode|Country code of the performance country (ISO Alpha-3).|No|
|[ScriptingDate](#scriptingdate)|performanceDate|Performance date.|No|
|[DocumentPosDetail](#documentposdetail)|posDetail|Receipt details.|No|
|Array<[DocumentPosPayment](#documentpospayment)>|posPayments|POS payment lines.|No|
|_number_|posReceiptBalance|Receipt: balance.
A positive value is the amount still to be paid.
A negative value is the overpaid amount or change.
|No|
|_boolean_|posReceiptBalanced|Is the receipt balanced, i.e. paid with no change?
True when the receipt is balanced.
|No|
|_number_|posReceiptChangeAmount|Change.|No|
|_boolean_|posReceiptPayed|Is the receipt paid?
True when the receipt is paid.
|No|
|_number_|posReceiptPaymentSum|Receipt: total payment amount.|No|
|_boolean_|prepaymentByDepositInvoice|Prepayment applies because a deposit invoice was created for this order. The payment term of the order remains unchanged.|Yes|
|Array<[DocumentPriceModifier](#documentpricemodifier)>|priceModifiers|Price changes (e.g. discounts).|No|
|_boolean_|processedByWorkflow|Is this processed by the workflow?|Yes|
|_boolean_|published|Is the document published (printed, sent by email)?|Yes|
|[DocumentQualifier](#documentqualifier)|qualifier|Document qualifier.|Yes|
|_string_|referencedOrderNumber|Order number from the predecessor document.|Yes|
|[ApiObjectReference](#apiobjectreference)|reportGroupRef|Report group, if it deviates from the default.|No|
|[ApiObjectReference](#apiobjectreference)|responsibleUserRef|Reference to the responsible user.|No|
|[DocumentAddress](#documentaddress)|returnDeliveryAddress|Return delivery address.|No|
|_number_|roundingAmount|Final amount rounding: difference between the rounded gross amount and (net + VAT).|Yes|
|_string_|salesAgentNumber|Sales agent number.|Yes|
|[ApiObjectReference](#apiobjectreference)|salesChannelRef|Reference to the assigned sales channel.|No|
|_string_|sellerTaxIdentificationNumber|Deviating VAT identification number of the own company under which the document is invoiced; empty if the one of the company address applies.|Yes|
|_number_|shippingCostSum|Total of the shipping costs (net and gross).|Yes|
|Array<[DocumentShippingCost](#documentshippingcost)>|shippingCosts|Shipping cost lines.|No|
|[ScriptingDate](#scriptingdate)|shippingDate|Shipping date.|No|
|_string_|sourceCountryCode|Country code of the country of origin (ISO Alpha-3).|No|
|_number_|stackProcessingPriority|Priority in the batch processing.|No|
|[OrderStackProcessingType](#orderstackprocessingtype)|stackProcessingType|Processing option for the batch.|No|
|_string_|supplierNumber|Supplier number.|Yes|
|Array<[TagDto](#tagdto)>|tags|Document tags.|No|
|[TaxIdVerificationState](#taxidverificationstate)|taxIdVerificationState|VAT ID validation status.|Yes|
|_string_|taxIdentificationNumber|VAT identification number.|No|
|_boolean_|taxLiabilityReversed|Is the reverse charge procedure under §13b UStG applied?|No|
|[TaxPerformanceLocationType](#taxperformancelocationtype)|taxPerformanceLocation|Place of the taxable performance.|No|
|_boolean_|taxable|Taxable or tax free.|No|
|_boolean_|taxableInDestinationCountry|For a non-EU place of performance the document is taxed with the tax of that country instead of as a tax-free export, because the own company is registered for VAT there.|No|
|Array<[DocumentTax](#documenttax)>|taxes|Document tax summary.|Yes|
|Array<[DocumentText](#documenttext)>|texts|Document texts.|No|
|_number_|totalBeforeModifier|Total price before discount [gross, net].|Yes|
|_number_|totalDocumentPriceModifier|Total document discount [gross, net].|Yes|
|_number_|totalGrossPrice|Total price gross.|Yes|
|_number_|totalGrossVolumeInCubicMeters|total gross Volume in cubic meters|Yes|
|_number_|totalLinePriceModifier|Total line discount [gross, net].|Yes|
|_number_|totalNetPrice|Total price net.|Yes|
|_number_|totalPartsTax|Total additional VAT on used parts (§ 10 Abs. 5 UStG).|Yes|
|_number_|totalPriceModifier|Total discount [gross, net].|Yes|
|_number_|totalTax|Total of all tax amounts (VAT and used-parts VAT).|Yes|
|_number_|totalVat|Total VAT.|Yes|
|_number_|userDefinedTotalGrossPrice|Gross invoice amount according to the supplier, only compared with the calculated total (purchase only)|No|
|_boolean_|userDefinedWeight|The total weight was set manually.|No|
|[EInvoiceValidationState](#einvoicevalidationstate)|valitoolValidationState|Validation status for electronic invoices.|Yes|
|[ScriptingDate](#scriptingdate)|valueDate|Value date.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentAdditionalInfo

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[BuyerReferenceOrigin](#buyerreferenceorigin)|buyerReferenceOrigin|Buyer reference origin.|Yes|
|[CalculationModeOrigin](#calculationmodeorigin)|calculationModeOrigin|Calculation mode origin.|Yes|
|Array<[AdditionalParameter](#additionalparameter)>|contextParameters|Parameters used in the {@link DocumentContext}.|No|
|[EN16931Origin](#en16931origin)|en16931Origin|Electronic invoice profile origin.|Yes|
|[DocumentAdditionalInfo$IncomingGoodsTarget](#documentadditionalinfoincominggoodstarget)|incomingGoodsTarget|Targets for the incoming goods for the whole document.|No|
|Array<[DocumentAdditionalInfo$IncomingGoodsTargetOfLine](#documentadditionalinfoincominggoodstargetofline)>|incomingGoodsTargetsPerLine|Targets for the incoming goods per document line.|No|
|[LanguageCodeOrigin](#languagecodeorigin)|languageCodeOrigin|Language origin.|No|
|_string_|previousDecisions|Contains the results of previous user decisions on this Document.|Yes|
|[DocumentRounding](#documentrounding)|roundingMode|Active rounding mode for this document (frozen from the SalesChannel).|Yes|
|[DocumentAdditionalInfo$SellerIdentifiers](#documentadditionalinfoselleridentifiers)|sellerIdentifiers|Identifiers of the seller as stated in an imported electronic invoice.|Yes|
|[TaxSituationOrigin](#taxsituationorigin)|taxSituationOrigin|Tax situation origin.|No|
|[TaxableOrigin](#taxableorigin)|taxableOrigin|Origin of the taxable settings of the document.|No|
|Array<[DocumentAdditionalInfo$PrintedTranslatedField](#documentadditionalinfoprintedtranslatedfield)>|translations|Translations.|No|



## DocumentAdditionalInfo$IncomingGoodsTarget

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|pickTrolleyId|Pick trolley for the incoming goods.|No|
|[Long](#long)|storageBinId|Storage bin for the incoming goods.|No|



## DocumentAdditionalInfo$IncomingGoodsTargetOfLine

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|lineId|Document line identifier.|No|
|[Long](#long)|pickTrolleyId|Pick trolley for the incoming goods.|No|
|[Long](#long)|sourceLineId|Predecessor document line identifier.|No|
|[Long](#long)|storageBinId|Storage bin for the incoming goods.|No|



## DocumentAdditionalInfo$PrintedTranslatedField

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|content|Translation.|No|
|_string_|entityName|For which entity?|No|
|_string_|fieldName|Field name.|No|



## DocumentAdditionalInfo$SellerIdentifiers

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|globalLocationNumber|Global location number (GLN) of the seller.|No|
|_Array<string>_|ibans|Normalized IBANs of the seller taken from the payment instructions.|No|
|_string_|taxIdentificationNumber|VAT identification number of the seller.|No|
|_string_|taxNumber|Tax number of the seller.|No|



## DocumentAddress

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accountRef|Reference to the account.|No|
|_string_|additionalAddressLine1|Additional address line1|No|
|_string_|additionalAddressLine2|Additional address line2|No|
|_string_|city|city|No|
|_string_|countryCode|country code IsoAlpha3|No|
|[ApiObjectReference](#apiobjectreference)|deliveryMethodRef|Delivery method.|No|
|[ApiObjectReference](#apiobjectreference)|deliveryTermRef|Delivery terms.|No|
|_string_|globalLocationNumber|GLN|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|languageCode|Language Code|No|
|_string_|mailContact|Mail contact|No|
|_string_|name1|address line 1|No|
|_string_|name2|address line 2|No|
|_string_|name3|address line 3|No|
|[ApiObjectReference](#apiobjectreference)|paymentMethodRef|Payment method.|No|
|[ApiObjectReference](#apiobjectreference)|paymentTermRef|Payment terms.|No|
|_string_|phoneContact|Phone contact|No|
|_string_|postOfficeBox|Post office box|No|
|_string_|postcode|Postcode|No|
|[ApiObjectReference](#apiobjectreference)|regionRef|Region|No|
|_string_|salutation|salutation for this address|No|
|_string_|street|Street|No|
|_string_|streetAddressNumber|Street address number|No|
|_string_|title|Title.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentCategory

| Value | Description |
| :---- | :---------- |
|CUSTOMER_OFFER||
|CUSTOMER_ORDER||
|CUSTOMER_DELIVERY_DOCUMENT||
|CUSTOMER_INVOICE||
|CUSTOMER_PROFORMA_INVOICE||
|CUSTOMER_DELIVERY_INVOICE||
|CUSTOMER_PROGRESS_INVOICE||
|CUSTOMER_FINAL_INVOICE||
|CUSTOMER_PARTIAL_INVOICE||
|CUSTOMER_INVOICE_CANCELLATION||
|CUSTOMER_DELIVERY_INVOICE_CANCELLATION||
|CUSTOMER_PROGRESS_INVOICE_CANCELLATION||
|CUSTOMER_FINAL_INVOICE_CANCELLATION||
|CUSTOMER_PARTIAL_INVOICE_CANCELLATION||
|CUSTOMER_DEPOSIT_INVOICE||
|CUSTOMER_DEPOSIT_INVOICE_CANCELLATION||
|CUSTOMER_CREDIT_NOTE_WITH_STOCK||
|CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK||
|CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK_CANCELLATION||
|CUSTOMER_CREDIT_NOTE_WITH_STOCK_CANCELLATION||
|CUSTOMER_RETURN_ANNOUNCEMENT||
|CUSTOMER_GOODS_RETURN||
|SUPPLIER_PRICE_REQUEST||
|SUPPLIER_ORDER||
|SUPPLIER_DELIVERY_DOCUMENT||
|SUPPLIER_INVOICE||
|SUPPLIER_DELIVERY_INVOICE||
|SUPPLIER_CREDIT_NOTE_WITH_STOCK||
|SUPPLIER_CREDIT_NOTE_WITHOUT_STOCK||
|SUPPLIER_DEPOSIT_INVOICE||
|SUPPLIER_PROGRESS_INVOICE||
|SUPPLIER_PARTIAL_INVOICE||
|SUPPLIER_FINAL_INVOICE||
|COMMISSION_SETTLEMENT||
|COMMISSION_SETTLEMENT_CANCELLATION||
|COMMISSION_STATEMENT||
|SUPPLIER_COMMISSION_CREDIT_NOTE||
|SUPPLIER_COMMISSION_CREDIT_NOTE_CANCELLATION||
|CUSTOMER_SUBSCRIPTION_CONTRACT||
|CUSTOMER_CALL_OFF_CONTRACT||
|SUPPLIER_ORDER_CONTRACT||
|POS_CASH_JOURNAL_OPENING||
|POS_CASH_RECEIPT||
|POS_RETURN_CASH_RECEIPT||
|POS_CASH_JOURNAL_DEPOSIT||
|POS_CASH_JOURNAL_EXPENSE||
|POS_CASH_JOURNAL_DEPOSIT_CANCELLATION||
|POS_CASH_JOURNAL_EXPENSE_CANCELLATION||
|POS_CASH_JOURNAL_WITHDRAWAL_CANCELLATION||
|POS_CASH_JOURNAL_WITHDRAWAL||
|POS_CASH_JOURNAL_CLOSING||
|FABRICATION_ORDER||


## DocumentCommissionOrigin

| Value | Description |
| :---- | :---------- |
|NOT_COMMISSIONABLE||
|USER_DEFINED||
|AUTOMATIC||
|PREDECESSOR||
|RECALCULATE||


## DocumentContractDetail

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is the contract active?|No|
|Array<[ApiObjectReference](#apiobjectreference)>|assetRefs|Assets the contract detail refers to.|No|
|_boolean_|calculateDirectly|Bill immediately?|No|
|[ScriptingDateTime](#scriptingdatetime)|closedAt|Time at which the contract was closed manually (header only, call-off contract).|Yes|
|[ApiObjectReference](#apiobjectreference)|closedByUserRef|User who closed the contract manually (header only, call-off contract).|Yes|
|_string_|closingReason|Reason for closing the contract before the contract quantity was reached (header only, call-off contract).|Yes|
|[ScriptingDate](#scriptingdate)|dueDate|Due date.|No|
|_string_|dueDateCalculation|Cron expression for calculating the due date. Required for subscription contracts.|No|
|[ScriptingDate](#scriptingdate)|endDate|Contract end (header only).|No|
|[ExcessCallOffRule](#excesscalloffrule)|excessCallOffRule|Rule for call-offs beyond the contract quantity. On the header the default for all lines, on a line a deviating rule (call-off contract).|No|
|_number_|excessCallOffTolerance|Permitted excess call-off in percent of the contract quantity. On the header the default for all lines, on a line a deviating value (call-off contract).|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ScriptingDate](#scriptingdate)|lastCustomerCancellationDate|Latest possible termination date for the customer.|No|
|[ScriptingDate](#scriptingdate)|lastProviderCancellationDate|Latest possible termination date for the provider.|No|
|[ScriptingDate](#scriptingdate)|nextDueDate|Next due date.|No|
|[ScriptingDate](#scriptingdate)|nextTaskCreationDate|Date from which the task for the current due date is created.|Yes|
|_boolean_|publishInPortal|Show in the portal?|No|
|[ScriptingDate](#scriptingdate)|runtimeFromDate|Term from.|No|
|[ScriptingDate](#scriptingdate)|runtimeToDate|Term until.|No|
|_number_|shortfallTolerance|Permitted shortfall in percent of the contract quantity. On the header the default for all lines, on a line a deviating value (call-off contract).|No|
|[ScriptingDate](#scriptingdate)|startDate|Contract start (header only).|No|
|[ScriptingDate](#scriptingdate)|taskCreatedForDueDate|Due date for which the last task was created. A task is created again as soon as the due date differs from it.|Yes|
|_string_|taskCreationPeriod|Cron expression for calculating the next task creation. Lines without their own expression use the one of the header.|No|
|[ApiObjectReference](#apiobjectreference)|taskTemplateRef|Template for automatic task creation (header only).|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentFabricationDetail

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|Array<[DocumentRef](#documentref)>|childFabricationOrderRefs|References to the child fabrication orders, sorted by their position.|Yes|
|[ApiObjectReference](#apiobjectreference)|componentsStorageRef|Material storage.|No|
|[EavFabrication](#eavfabrication)|custom|Custom field.|No|
|[ApiObjectReference](#apiobjectreference)|defectiveStorageBinRef|Defect storage bin (when the storage uses storage bins).|No|
|[ApiObjectReference](#apiobjectreference)|defectiveStorageRef|Defect storage.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_number_|minimumDegreeOfFulfillment|Minimum degree of fulfillment.|No|
|_string_|note|Note.|No|
|[DocumentRef](#documentref)|parentFabricationOrderRef|Reference to the parent fabrication order.|Yes|
|[ApiObjectReference](#apiobjectreference)|qualityAssuranceStorageBinRef|Quality assurance storage bin (when the storage uses storage bins).|No|
|[ApiObjectReference](#apiobjectreference)|qualityAssuranceStorageRef|Quality assurance storage.|No|
|[ScriptingDate](#scriptingdate)|startDate|Start date.|No|
|[ApiObjectReference](#apiobjectreference)|targetStorageBinRef|Target storage bin (when the storage uses storage bins).|No|
|[ApiObjectReference](#apiobjectreference)|targetStorageRef|Target storage.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|[ApiObjectReference](#apiobjectreference)|workbenchStorageBinRef|Workbench storage bin (when the storage uses storage bins).|No|
|[ApiObjectReference](#apiobjectreference)|workbenchStorageRef|Workbench storage.|No|



## DocumentFinanceBooking

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|comment|Comment.|No|
|_string_|costCenter1|Cost center.|No|
|_string_|description|Booking text.|No|
|[Long](#long)|documentLineId|Document line identifier.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|ledgerNumber|Finance account number.|No|
|_string_|transactionKey|Transaction key.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentImportType

| Value | Description |
| :---- | :---------- |
|NOT_IMPORTED||
|TRANSFERABLE||
|TRANSFERABLE_AND_EDITABLE||
|HISTORICAL_DATA||
|E_INVOICE||
|EXTERNALLY_CREATED||


## DocumentLine

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleId|Article.|No|
|_boolean_|articleTaxLiabilityReversed|§13b UStG preset of the article.|Yes|
|_number_|baseCapacity|Base unit content.|No|
|[UnitTypeReference](#unittypereference)|baseCapacityUnit|Base unit.|No|
|[Long](#long)|baseLineId|Reference to the base line.|No|
|_number_|basePrice|Price per unit in base currency.|No|
|_number_|baseSalesValueNet|Line net sales value in base currency.|No|
|_number_|baseTotalDocumentPriceModifier|Price adjustments - proportionally from the document, in base currency.|No|
|_number_|baseTotalLinePrice|Total line price in base currency.|No|
|_number_|baseTotalLinePriceModifier|Price adjustments - line, in base currency.|No|
|Array<[DocumentLineBooking](#documentlinebooking)>|bookings|Bookings.|No|
|_number_|calculatedTaxValue|Calculated tax amount, only set while the tax amount is user defined|Yes|
|_number_|calculatedTotalLinePrice|Calculated line total [gross, net], only set while the line total is user defined|Yes|
|_string_|calculationData|Calculation structure.|No|
|_number_|callOffFulfillment|Called-off quantity in percent of the contract quantity, above 100 on excess call-off (call-off contract only).|Yes|
|_number_|calledOffQuantity|Quantity called off so far by orders (call-off contract only).|Yes|
|_number_|capacity|Unit of measure content.|No|
|[UnitTypeReference](#unittypereference)|capacityUnit|Unit of measure.|No|
|_boolean_|cashDiscountable|Is this line eligible for the payment discount?|No|
|[DocumentCommissionOrigin](#documentcommissionorigin)|commissionOrigin|Commission origin.|No|
|_boolean_|commissionable|Is this line eligible for commission?|No|
|Array<[DocumentLineCommission](#documentlinecommission)>|commissions|Commissions.|No|
|_boolean_|complete|Is this line completely processed?|Yes|
|Array<[DocumentLineComponent](#documentlinecomponent)>|components|Components.|No|
|[ScriptingDate](#scriptingdate)|confirmedDeliveryDate|Confirmed delivery date.|No|
|[ScriptingDate](#scriptingdate)|confirmedDeliveryDateEnd|Confirmed delivery period end (only required for delivery periods when the delivery date is set).|No|
|[DocumentContractDetail](#documentcontractdetail)|contractDetail|Contract information.|No|
|[ApiObjectReference](#apiobjectreference)|convertedIntoBundleArticleRef|Dissolved into container articles.|Yes|
|[ApiObjectReference](#apiobjectreference)|costDistributionSchemaRef|Schema to distribute the amount of this line onto other purchase lines.|No|
|Array<[DocumentLineCostDistribution](#documentlinecostdistribution)>|costDistributions|Distribution of the amount of this line onto other purchase lines. Lines assigned here receive the costs, otherwise they are distributed onto the lines of this document.|No|
|[CountryReference](#countryreference)|country|Country of origin.|No|
|[ApiObjectReference](#apiobjectreference)|countryRegion|Region of the payment when it comes from within the country.|No|
|[EavDocumentline](#eavdocumentline)|custom|Custom fields.|No|
|[DocumentLineRef](#documentlineref)|customerOrderLineRef|Reference to the customer order line.|No|
|_string_|customsTariffNumber|Customs tariff number.|No|
|[ScriptingDate](#scriptingdate)|deliveryDate|Delivery date.|No|
|[ScriptingDate](#scriptingdate)|deliveryDateEnd|Expected delivery period end (only required for delivery periods when the delivery date is set).|No|
|[ApiObjectReference](#apiobjectreference)|deliveryMethodRef|Delivery method.|No|
|[ApiObjectReference](#apiobjectreference)|deliveryTermRef|Delivery term.|No|
|_string_|deliveryText|Delivery text.|No|
|_string_|description|Article description.|No|
|_boolean_|disassemblyOnGoodsArrival|Whether the fabrication article is disassembled into its components on goods arrival.|No|
|_number_|disassemblyQuantity|Quantity of the fabrication article that is disassembled into its components on goods arrival. Empty means the whole line quantity.|No|
|_boolean_|discountable|Is this line eligible for discount?|No|
|_boolean_|doPrintLabel|Should labels be printed for this line?|No|
|[DropShippingPolicy](#dropshippingpolicy)|dropShippingPolicy|Drop shipping policy.|No|
|_string_|externalArticleDescription|External article description.|Yes|
|_string_|externalArticleName|External article name.|Yes|
|_string_|externalArticleNumber|External article number.|Yes|
|_string_|externalLineNumber|Line number in the business partner's document, e.g. the invoice line identifier (BT-126) of an imported e-invoice.|Yes|
|_string_|externalReferenceVds|External reference to the VDS parcel.|No|
|_boolean_|fabricationArticle|Whether the article of this line is a fabrication article.|Yes|
|Array<[DocumentLineFabricationComponent](#documentlinefabricationcomponent)>|fabricationComponents|Components.|No|
|[DocumentLineFabricationDetail](#documentlinefabricationdetail)|fabricationDetail|Fabrication details.|No|
|[DocumentFinanceBooking](#documentfinancebooking)|financeBooking|Finance booking.|No|
|_number_|grossWeight|Gross weight.|No|
|[UnitTypeReference](#unittypereference)|grossWeightUnit|Gross weight unit.|No|
|_boolean_|hasAccessories|Does the article have accessories?|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[AccessoryInsertTerm](#accessoryinsertterm)|insertTerm|Accessory insert term.|No|
|_string_|internalPriceModifierInfo|Internal price change information.|No|
|_string_|internalVatInfo|Internal tax information.|No|
|[DocumentLineType](#documentlinetype)|lineType|Line type.|No|
|[ApiObjectReference](#apiobjectreference)|mainArticleLineRef|Reference to the accessory's main article line.|No|
|_string_|name|Article name.|No|
|_number_|netCalculationPurchasePrice|Net calculation purchase price|No|
|_number_|netWeight|Net weight.|No|
|[UnitTypeReference](#unittypereference)|netWeightUnit|Net weight unit.|No|
|_string_|number|Article number.|No|
|[ApiObjectReference](#apiobjectreference)|onGoodsArrivalConvertIntoBundleArticleRef|Bundle article the received goods of this line are converted into.|Yes|
|_number_|openCallOffQuantity|Quantity not yet called off, 0 on excess call-off (call-off contract only).|Yes|
|_string_|packageOptions|Shipper-specific information.|No|
|_boolean_|partsTaxApplicable|Whether used-parts tax (Altteilesteuer) applies to this line; null takes the setting of the line's tax schema, true/false overrides it.|No|
|_number_|partsTaxBaseAmount|Taxable base amount of the used-parts tax for this line.|Yes|
|[ScriptingDate](#scriptingdate)|performanceDate|Performance date.|No|
|_number_|pickingQuantity|Quantity in the picking process.|Yes|
|[DocumentLinePosDetail](#documentlineposdetail)|posDetail|POS information.|No|
|_number_|position|Position number.|Yes|
|_number_|positionOfArticleLine|Position number across all article lines.|Yes|
|_number_|preOrderPickedQuantity|Pre-ordered quantity in the picking process.|Yes|
|_number_|presetPrice|Preset value for the price calculation.|Yes|
|[JsonNode](#jsonnode)|previousDecisions|Contains the results of previous user decisions on this DocumentLine.|Yes|
|_number_|price|Price per quantity [gross, net].|No|
|Array<[DocumentPriceModifier](#documentpricemodifier)>|priceModifiers|Applied price changes.|No|
|[ProductPriceOrigin](#productpriceorigin)|priceOrigin|Price origin.|Yes|
|[PriceSelectionCriteria](#priceselectioncriteria)|priceSelectionCriteria|Price determination criteria.|Yes|
|_number_|priceUnit|Price unit.|No|
|[ProductType](#producttype)|productType|Product type.|No|
|_boolean_|progressInvoice|Is this a progress invoice line?|No|
|_number_|quantity|Quantity.|No|
|_number_|quantityCommitted|Processed quantity.|Yes|
|_boolean_|recalcLinePriceViaComponents|Should the DocumentLine be recalculated from the components?|No|
|[DocumentLineReturnDetail](#documentlinereturndetail)|returnDetail|Return details.|No|
|[RevenueCalculation](#revenuecalculation)|revenueCalculation|Gross profit determination.|Yes|
|_number_|salesValueNet|Net total price (after the price changes).|Yes|
|[ArticleSerialType](#articleserialtype)|serialType|Serial type.|Yes|
|_number_|settledOpenItemBalance|Open remaining amount of the open item to settle (only in the response).|No|
|_string_|settledOpenItemComment|Note on the open item line - transferred into the open item comment on closing.|No|
|_number_|settledOpenItemDiscountAmount|Payment discount of the open item to settle that is applicable at the document date (only in the response).|No|
|[ScriptingDate](#scriptingdate)|settledOpenItemPaymentDueDate|Due date of the open item to settle (only in the response).|No|
|[ApiObjectReference](#apiobjectreference)|settledOpenItemRef|Reference to the open item to settle (only for OPEN_ITEM_SETTLEMENT).|No|
|[RequestDocumentLineShippingCostDetail](#requestdocumentlineshippingcostdetail)|shippingCostDetail|Shipping cost details; only set for shipping cost lines that are kept as a numbered document line (e.g. in a collective invoice).|No|
|[ScriptingDate](#scriptingdate)|shippingDate|Shipping date.|No|
|[DocumentLineRef](#documentlineref)|sourceLineRef|Reference to the predecessor document line.|No|
|[ApiObjectReference](#apiobjectreference)|storage|Reference to the storage.|No|
|_string_|storageInfo|picking hint|No|
|Array<[Long](#long)>|supplierOrderLineIds|Reference to the supplier order line.|No|
|_boolean_|taxLiabilityReversed|Is §13b UStG applied?|Yes|
|[ApiObjectReference](#apiobjectreference)|taxSchemaRef|Tax schema.|No|
|Array<[DocumentTax](#documenttax)>|taxes|Taxes.|No|
|Array<[DocumentText](#documenttext)>|texts|Line texts.|No|
|_number_|totalDocumentPriceModifier|Total of the document price changes [gross, net].|Yes|
|_number_|totalGrossVolumeInCubicMeters|unit gross Volume in cubic meters|Yes|
|_number_|totalGrossWeight|Total gross weight.|No|
|_number_|totalLinePrice|Line total [gross, net], i.e. price * quantity less the line discounts.|Yes|
|_number_|totalLinePriceModifier|Total of the line price changes [gross, net].|Yes|
|_number_|totalNetWeight|Total net weight.|No|
|_number_|unitGrossVolumeInCubicMeters|unit gross Volume in cubic meters|No|
|[UnitTypeReference](#unittypereference)|unitType|Unit type.|No|
|_boolean_|userDefinedTaxFree|User defined as tax-free, takes precedence over the determined tax rate (purchase only)|No|
|[ApiObjectReference](#apiobjectreference)|userDefinedTaxRateRef|User defined tax rate, takes precedence over the determined tax rate (purchase only)|No|
|_number_|userDefinedTaxValue|User defined tax amount, takes precedence over the calculated tax amount (purchase only)|No|
|_number_|userDefinedTotalLinePrice|User defined line total [gross, net], takes precedence over price * quantity minus line discounts (purchase only)|No|
|Array<[ApiObjectReference](#apiobjectreference)>|variantValues|Product variant values.|Yes|
|_number_|vat|Tax amount.|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|_string_|voucherCode|Scanned code of the preprinted voucher card (VOUCHER_SALE of a voucher type with scanned codes only)|No|
|[ApiObjectReference](#apiobjectreference)|voucherRef|The affected voucher: for VOUCHER_REDEMPTION the one to redeem, for VOUCHER_SALE the issued or reserved one, or on return, credit note or cancellation the returned one|No|
|[ApiObjectReference](#apiobjectreference)|voucherTypeRef|Voucher type to issue (VOUCHER_SALE only)|No|
|_number_|warrantyInMonths|Warranty in months.|No|



## DocumentLineBooking

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|articleRef|Booked article.|Yes|
|_boolean_|batchSelectedAutomatically|Was the batch selected automatically at the POS by the earliest best before date?|Yes|
|[ScriptingDate](#scriptingdate)|expiryDate|Expiry date.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|note|Note.|No|
|_number_|quantity|Booked quantity.|No|
|_string_|serialNumber1|Serial number 1.|No|
|_string_|serialNumber2|Serial number 2.|No|
|[ApiObjectReference](#apiobjectreference)|serialNumberRef|Serial number (object).|No|
|[ApiObjectReference](#apiobjectreference)|storageBinRef|Booked storage bin.|No|
|_string_|udi|Unique Device Identifier (UDI)|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentLineCommission

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|comment|Comment.|No|
|[CommissionBasis](#commissionbasis)|commissionBasis|Basis of a percentage commission: net line value after or before the document discount|No|
|_string_|description|Description.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[DocumentCommissionOrigin](#documentcommissionorigin)|origin|Origin.|No|
|[ApiObjectReference](#apiobjectreference)|salesAgentAccountRef|Sales agent.|No|
|_number_|value|Commission percentage or value.|No|
|_string_|valueCurrencyCode|the currency-code IsoAlpha3|No|
|[ValueType](#valuetype)|valueType|Commission type.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentLineComponent

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleId|Reference to the component article.|No|
|Array<[DocumentLineBooking](#documentlinebooking)>|bookings|Bookings for this component.|No|
|[EavDocumentlinecomponent](#eavdocumentlinecomponent)|custom|Custom fields.|No|
|_string_|description|Article description.|No|
|[DocumentLineComponentFabricationDetail](#documentlinecomponentfabricationdetail)|fabricationDetail|Fabrication details.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|name|Article name.|No|
|_number_|pickingQuantity|Quantity in picking.|No|
|_number_|position|Component position in the assembly.|No|
|_number_|price|Unit price.|No|
|_number_|quantity|Quantity.|No|
|_number_|quantityCommitted|Delivered quantity.|No|
|_number_|quantityPerAssemblyGroup|Quantity per assembly.|No|
|[ArticleSerialType](#articleserialtype)|serialType|Serial type.|Yes|
|[Long](#long)|sourceDocumentLineComponentId|Reference to the component in the source Document.|No|
|Array<[DocumentText](#documenttext)>|texts|Component texts.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentLineComponentFabricationDetail

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[EavFabricationlinecomponent](#eavfabricationlinecomponent)|custom|Custom field.|No|
|_number_|deviatingUnitPrice|Deviating production costs.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|serialInheritanceComponent|Use for the serial number inheritance.|No|
|[ProductArticleRef](#productarticleref)|sourceBundleArticleRef|Source container article for the material transfer.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentLineCostDistribution

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|amount|Distributed amount in base currency.|Yes|
|[CostDistributionMethod](#costdistributionmethod)|appliedMethod|Distribution method applied on booking.|Yes|
|_number_|basis|Basis of the target line: its value in base currency, its gross weight, its gross volume in cubic meters or its quantity.|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|manuallyAssigned|The target line was assigned by the user and not determined on booking.|Yes|
|_boolean_|stockBooked|The share is booked as purchase price correction onto a goods receipt and affects the average purchase price. False if the target line has no goods receipt.|Yes|
|_string_|targetArticleName|Article name of the purchase line the costs are distributed onto.|Yes|
|_string_|targetArticleNumber|Article number of the purchase line the costs are distributed onto.|Yes|
|[ApiObjectReference](#apiobjectreference)|targetDocumentRef|Document of the purchase line the costs are distributed onto.|Yes|
|[ApiObjectReference](#apiobjectreference)|targetLineRef|Purchase line the costs are distributed onto.|No|
|[ScriptingDate](#scriptingdate)|valueDate|Value date of the cost booking.|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentLineFabricationBookedComponent

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleId|Article identifier.|No|
|_string_|description|Article description.|No|
|_string_|name|Article name.|No|
|_string_|number|Article number.|No|
|_number_|quantity|Quantity used.|No|
|[ApiObjectReference](#apiobjectreference)|serialNumberRef|Serial number.|No|



## DocumentLineFabricationComponent

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ProductArticleRef](#productarticleref)|componentArticleRef|Component article.|No|
|_string_|description|Description.|No|
|_number_|deviatingUnitPrice|Deviating production costs.|No|
|[UnitTypeReference](#unittypereference)|deviatingUnitRef|Deviating product unit.|No|
|_boolean_|forSerialInheritance|Basis for inheriting the serial number.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|name|Label.|No|
|_number_|position|Position.|No|
|_number_|quantity|Quantity.|No|
|[ProductArticleRef](#productarticleref)|sourceBundleArticleRef|Source container article for the material transfer.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentLineFabricationDetail

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[EavFabricationline](#eavfabricationline)|custom|Custom field.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_number_|quantityCommitted|Quantity produced.|No|
|_number_|quantityDefective|Quantity defective.|No|
|_number_|quantityFinished|Quantity completed.|No|
|_number_|quantityInQA|Quantity in quality assurance.|No|
|Array<[DocumentLineFabricationDetailSerialNumber](#documentlinefabricationdetailserialnumber)>|serialNumbers|Produced serial numbers.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentLineFabricationDetailSerialNumber

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|Array<[DocumentLineFabricationBookedComponent](#documentlinefabricationbookedcomponent)>|bookedComponents|Booked components.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_number_|quantity|Produced or planned quantity.|No|
|_number_|quantityCommitted|Actually produced quantity.|No|
|_number_|quantityDefective|Quantity defective.|No|
|_number_|quantityFinished|Quantity completed.|No|
|_number_|quantityInQA|Quantity in quality assurance.|No|
|[ArticleSerialNumber](#articleserialnumber)|serialNumber|Produced serial number.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentLinePatchRequest

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[JsonNode](#jsonnode)|line|Line fields to change, as a partial patch|No|
|Array<[AdditionalParameter](#additionalparameter)>|parameters|additional parameters for transition|No|



## DocumentLinePosDetail

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|balanceBeforeWithdrawal|Payment method balance before the withdrawal.|Yes|
|_string_|cancelledExternalPaymentId|External payment identifier of the payment to cancel (only for CANCEL).|No|
|_boolean_|deletable|Can this payment line be removed from the document? False while the payment is still running or has already been executed successfully.|Yes|
|[Long](#long)|depositExpenseTypeId|Deposit or expense type.|No|
|_string_|externalPaymentErrorMessage|Error message from the payment backend (only for a failed payment).|No|
|_string_|externalPaymentId|External payment identifier for the connection to the payment backend.|No|
|[PosPaymentStatus](#pospaymentstatus)|externalPaymentStatus|External payment status.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[Long](#long)|paymentMethodId|Payment method.|No|
|[PosPaymentOperation](#pospaymentoperation)|paymentOperation|Payment operation type (PAYMENT, CANCEL, REFUND).|No|
|[PosLineType](#poslinetype)|posLineType|Line type.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|_number_|withdrawToBalance|Withdrawal to amount (mode BALANCE) — remaining amount that stays in the POS register.|Yes|
|_number_|withdrawalAmount|Withdrawal amount (mode MANUAL).|Yes|
|[CashJournalWithdrawalMode](#cashjournalwithdrawalmode)|withdrawalMode|Mode for the withdrawal at the cash closing.|Yes|



## DocumentLineRef

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|articleNumber|Article number.|No|
|[DocumentCategory](#documentcategory)|category|Document category.|No|
|_string_|displayName|Customer short label.|No|
|[Long](#long)|documentId|Document identifier.|No|
|_string_|documentState|Document state.|No|
|_string_|documentType|Document type.|No|
|[Long](#long)|id|Document line identifier.|No|
|_string_|name|Article name.|No|
|_string_|number|Document number.|No|
|_number_|position|Position number.|No|
|_number_|price|price per quantity [GROSS, NET]|No|
|_number_|quantity|quantity|No|



## DocumentLineReturnDetail

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|customerShareOnReduction|Customer share of a price reduction in percent (0-100). How much % of the saving is credited to the customer?|No|
|_number_|customerShareOnSurcharge|Customer share of a surcharge in percent (0-100). How much % of the surcharge does the customer pay?|No|
|[ApiObjectReference](#apiobjectreference)|deliveryMethodRef|Delivery method for the return (how the customer sends it back).|No|
|[ApiObjectReference](#apiobjectreference)|deliveryTermRef|Delivery term for the return (how the customer sends it back).|No|
|[ApiObjectReference](#apiobjectreference)|goodsExchangeArticleRef|Reference to the replacement article (only for GOODS_EXCHANGE_*; default: the same article as in the document line).|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|repairRequested|Is a repair requested (only for GOODS_EXCHANGE_ITEM_GETS_SEND_BACK)?|No|
|[ApiObjectReference](#apiobjectreference)|replacementDeliveryMethodRef|Delivery method for the replacement shipment when transferred into a shipment or customer order.|No|
|[ApiObjectReference](#apiobjectreference)|replacementDeliveryTermRef|Delivery term for the replacement shipment when transferred into a shipment or customer order.|No|
|[ReturnCategory](#returncategory)|returnCategory|Return category.|No|
|[ApiObjectReference](#apiobjectreference)|returnCauseRef|Reference to the return cause.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|_boolean_|waitForReturnBeforeExchange|Wait for the return before the goods replacement (only for GOODS_EXCHANGE_ITEM_GETS_SEND_BACK)?|No|
|_boolean_|warrantyExchange|Is this a warranty exchange (only for *_ITEM_GETS_SEND_BACK)?|No|



## DocumentLineType

| Value | Description |
| :---- | :---------- |
|ARTICLE_LINE||
|ALTERNATIVE_POSITION||
|LINK_POSITION||
|OPTIONAL_POSITION||
|TEXT_LINE||
|SHIPPING_COST_LINE||
|SUBTOTAL||
|POS||
|ROUNDING_LINE||
|OPEN_ITEM_SETTLEMENT||
|ON_ACCOUNT_PAYMENT||
|VOUCHER_SALE||
|VOUCHER_REDEMPTION||


## DocumentPatchRequest

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[JsonNode](#jsonnode)|document|Document fields to change as a partial patch.|No|
|Array<[AdditionalParameter](#additionalparameter)>|parameters|additional parameters for transition|No|



## DocumentPosDetail

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|cashDrawerRef|Cash drawer.|No|
|[ApiObjectReference](#apiobjectreference)|cashJournalRef|Cash book.|No|
|_string_|clientSerialNumber|Client serial number.|No|
|_string_|externalReference|External reference.|Yes|
|[ApiObjectReference](#apiobjectreference)|fiscalizationBackendRef|Fiscalization backend the document was created with.|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ApiObjectReference](#apiobjectreference)|posRegisterRef|POS register.|No|
|_number_|revision|Revision|No|
|_string_|signature|Signature.|No|
|[Long](#long)|signatureCounter|Signature counter.|No|
|[Long](#long)|timeEnd|Transaction end time.|No|
|[Long](#long)|timeStart|Transaction start time.|No|
|[Long](#long)|transactionNumber|Transaction number.|No|
|_string_|tssSerialNumber|TSS serial number.|No|
|[TssSignature](#tsssignature)|tssSignature|TSS signature.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|_boolean_|withdrawalFromClosing|Was this cash withdrawal created by the cash closing? Such a withdrawal cannot be cancelled on its own.|Yes|



## DocumentPosPayment

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|amount|Amount.|No|
|_number_|balanceBeforeWithdrawal|Payment method balance before the withdrawal (set by the backend).|Yes|
|_string_|cancelledExternalPaymentId|External payment identifier of the payment to cancel (only for CANCEL).|Yes|
|_boolean_|deletable|Can this payment line be removed from the document? False while the payment is still running or has already been executed successfully.|Yes|
|[ApiObjectReference](#apiobjectreference)|depositExpenseTypeRef|Deposit or expense type.|No|
|_string_|externalPaymentErrorMessage|Error message from the payment backend (only for a failed payment).|Yes|
|_string_|externalPaymentId|External payment identifier for the connection to the payment backend.|Yes|
|[PosPaymentStatus](#pospaymentstatus)|externalPaymentStatus|External payment status.|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[PosPaymentOperation](#pospaymentoperation)|paymentOperation|Payment operation type (PAYMENT, CANCEL, REFUND).|Yes|
|[PosLineType](#poslinetype)|posLineType|Line type.|No|
|[ApiObjectReference](#apiobjectreference)|posPaymentMethodRef|Payment method.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|_string_|voucherCode|Scanned code of the preprinted voucher card a POS return is refunded on, or the captured number of a redeemed foreign voucher|No|
|[ApiObjectReference](#apiobjectreference)|voucherRef|Redeemed voucher, voucher payments only; on a POS return the voucher that is credited|No|
|[ApiObjectReference](#apiobjectreference)|voucherTypeRef|Voucher type of a voucher balance (final balance and withdrawal lines) or of a redeemed foreign voucher|No|
|_number_|withdrawToBalance|Withdrawal to amount (mode BALANCE) — remaining amount that stays in the POS register.|No|
|_number_|withdrawalAmount|Withdrawal amount; in mode MANUAL provided by the user, in modes FULL/BALANCE/NONE calculated by the backend from the current balance.|No|
|[CashJournalWithdrawalMode](#cashjournalwithdrawalmode)|withdrawalMode|Mode for the withdrawal at the cash closing (only relevant for a CASH_FINAL_BALANCE line).|No|



## DocumentPriceModifier

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|baseCalculatedValue|Calculated modifier value in base currency.|No|
|_number_|baseValue|Modifier value in base currency.|No|
|_number_|calculatedValue|calculated discount/surcharge|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[PriceModifierType](#pricemodifiertype)|modifierType|modifierType|No|
|_string_|name|Name of modifier|No|
|[Long](#long)|sourceId|ID of Source entity of price modifier|No|
|[DocumentPriceModifier$PriceModifierSourceType](#documentpricemodifierpricemodifiersourcetype)|sourceType|Source of price modifier|No|
|_number_|value|Value|No|
|[ValueType](#valuetype)|valueType|Type of value|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentPriceModifier$PriceModifierSourceType

| Value | Description |
| :---- | :---------- |
|CUSTOM||
|PRODUCT||
|DISCOUNT_GROUP||
|PREDECESSOR_DOCUMENT||


## DocumentQualifier

| Value | Description |
| :---- | :---------- |
|SALE||
|PURCHASE||
|COMMISSION||
|SALES_CONTRACT||
|PURCHASE_CONTRACT||
|POINT_OF_SALE||
|FABRICATION||
|RMA||


## DocumentRef

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[DocumentCategory](#documentcategory)|category|Document category.|No|
|_string_|documentState|Document state.|No|
|_string_|documentType|Document type.|No|
|[Long](#long)|id|Unique identifier.|No|
|_string_|number|Document number.|No|



## DocumentRounding

| Value | Description |
| :---- | :---------- |
|NONE||
|SWITZERLAND||


## DocumentShippingCost

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|cashDiscountable|Is this eligible for the payment discount?|No|
|_number_|costs|Shipping costs.|No|
|_string_|description|Article description.|No|
|_boolean_|discountable|Is this eligible for discount?|No|
|_boolean_|freeShipping|No shipping costs (free shipping).|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|manualCosts|Were the shipping costs entered manually?|No|
|_string_|name|Article name.|No|
|_number_|purchasePrice|Purchase price.|No|
|Array<[DocumentTax](#documenttax)>|taxes|Taxes.|No|
|Array<[DocumentText](#documenttext)>|texts|Texts.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentSupplyType

| Value | Description |
| :---- | :---------- |
|GOODS||
|SERVICES||


## DocumentSupplyTypeOrigin

| Value | Description |
| :---- | :---------- |
|AUTOMATIC||
|PREDECESSOR||
|USER_DEFINED||


## DocumentTax

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|baseGrossAmount|Gross amount in base currency.|No|
|_number_|baseTaxValue|Tax amount in base currency.|No|
|_number_|baseTaxableAmount|Taxable amount in base currency.|No|
|_number_|grossAmount|gross amount|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|internalCalculationInfo|internal calculation infos|No|
|_boolean_|taxFree|Is this tax free?|No|
|[ApiObjectReference](#apiobjectreference)|taxRateRef|reference to tax rate|No|
|[DocumentTaxType](#documenttaxtype)|taxType|tax type|No|
|_number_|taxValue|tax value|No|
|_number_|taxableAmount|taxable amount|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentTaxType

| Value | Description |
| :---- | :---------- |
|VAT||
|PARTS_TAX||


## DocumentText

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|content|if this attribute is used, the text is used as free-text|No|
|_boolean_|deleted|Removed and should therefore no longer be shown.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|initialized|Is the content filled?|Yes|
|_boolean_|notTransferableIntoFurtherDocuments|The text stays in the document it was inserted or resolved in, but is not transferred into any further successor document.|No|
|[TextPosition](#textposition)|textPosition|position relative to the product line OR Document. For usage within text-line, this position is irrelevant|No|
|[ApiObjectReference](#apiobjectreference)|textTemplateRef|Text template.|No|
|_boolean_|transferableIntoSubsequentDocuments|Does this text remain after transfer into a subsequent document|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentTransferToStateRequest
### Description
Transfer-to-State-Request to process documents.

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[DocumentType](#documenttype)|copyTargetDocumentType||No|
|[RequestDocument](#requestdocument)|document|Additional info to process the target document.|No|
|[Long](#long)|documentId|ID of a document|No|
|Array<[AdditionalParameter](#additionalparameter)>|parameters|Additional parameters|No|
|[EDocumentTransition](#edocumenttransition)|transition|Transition to the desired target state|No|



## DocumentTransferToTypeRequest
### Description
Transfer-to-type request for documents

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|copyDocument|Whether the document should be copied (default: no)|No|
|[Long](#long)|documentId|ID of a document|No|
|Array<[AdditionalParameter](#additionalparameter)>|parameters|Additional parameters|No|
|_string_|targetDocumentType|Desired target document type|No|



## DocumentType

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is this document type active?|No|
|[DocumentCategory](#documentcategory)|category|associated category|No|
|_boolean_|defaultTypeOfCategory|Is this document type the default document type of its category?|No|
|Array<[DocumentTypeFollowUp](#documenttypefollowup)>|followUpDocumentTypes|follow up document types|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|key|unique key for this type (internal representation)|No|
|Array<[DocumentTypeLabel](#documenttypelabel)>|labels|label/name of this type|No|
|_string_|nextNumber|Next document number.|Yes|
|[PublishingPolicy](#publishingpolicy)|publishingPolicy|Assigned DMS document behavior.|No|
|_boolean_|requiresBusinessRelationship|The business relation is mandatory.|No|
|[SequencerConfiguration](#sequencerconfiguration)|sequencerConfiguration|Number range.|No|
|[ApiObjectReference](#apiobjectreference)|shelfDocumentTypeRef|Reference to the document type in the DMS.|No|
|_boolean_|showForManualDocumentCreation|May this type be used to create new documents?|No|
|_number_|sortOrder|Sort order.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentTypeFollowUp

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is this successor document type active?|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ApiObjectReference](#apiobjectreference)|sourceDocumentTypeRef|source type|No|
|[ApiObjectReference](#apiobjectreference)|targetDocumentTypeRef|target type|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentTypeLabel

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|label/name of this type (for display)|No|
|_string_|labelPrintout|label/name of this type (for printout)|No|
|_string_|languageCode|Language code|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DocumentTypeState

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[DocumentTypeState$StateDefinition](#documenttypestatestatedefinition)|definition|additional state information|No|
|_string_|key|unique key for this state|No|
|_string_|label|label/name of this state|No|



## DocumentTypeState$StateDefinition

| Value | Description |
| :---- | :---------- |
|SELECTABLE_TYPES||
|EDITABLE||
|DELETED||


## DocumentTypeTerm

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|content|content|No|
|[ApiObjectReference](#apiobjectreference)|documentType|documentType|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|languageCode|Language.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## DropShippingPolicy

| Value | Description |
| :---- | :---------- |
|ANY||
|DROP_SHIPPING||
|STORAGE||
|STORAGE_WITH_FALLBACK_TO_DROP_SHIPPING||


## DummySerialNumberStockTransferApi

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleId|Article.|No|
|[ScriptingDate](#scriptingdate)|bookDate|Booking date.|No|
|_boolean_|ignoreExpiryDateOnStockBooking|Ignore expiry date on stock booking|No|
|_string_|note|Note.|No|
|[Long](#long)|picklistLineComponentId|Picklist line component, if the booking takes place for it.|No|
|_number_|quantity|Quantity.|No|
|[Long](#long)|serialNumberId|Serial number.|No|
|[Long](#long)|sourceStorageBinId|Source storage bin.|No|
|[Long](#long)|sourceStorageId|Source storage.|No|
|[ScriptingDate](#scriptingdate)|targetExpiryDate|Best-before or expiry date, if the article requires one.|No|
|_string_|targetSerialNumber|Valid serial number.|No|
|[Long](#long)|targetStorageBinId|Target storage bin.|No|
|[Long](#long)|targetStorageId|Target storage.|No|



## ECrmPriorityType

| Value | Description |
| :---- | :---------- |
|CRITICAL||
|NORMAL||
|LOW||


## ECrmSpecialDocumentRefType

| Value | Description |
| :---- | :---------- |
|NONE|Regular document|
|CUSTOMER_OFFER|Quotation|
|CUSTOMER_ORDER|Order|
|BILLING_DOCUMENT|Billing document|


## ECrmType

| Value | Description |
| :---- | :---------- |
|TASK|Tasks|
|DEAL|Deals|
|PROJECT|Projects|


## EDocumentCategory

| Value | Description |
| :---- | :---------- |
|CUSTOMER_OFFER||
|CUSTOMER_ORDER||
|CUSTOMER_DELIVERY_DOCUMENT||
|CUSTOMER_INVOICE||
|CUSTOMER_PROFORMA_INVOICE||
|CUSTOMER_DELIVERY_INVOICE||
|CUSTOMER_DEPOSIT_INVOICE||
|CUSTOMER_DEPOSIT_INVOICE_CANCELLATION||
|CUSTOMER_PROGRESS_INVOICE||
|CUSTOMER_PROGRESS_INVOICE_CANCELLATION||
|CUSTOMER_PARTIAL_INVOICE||
|CUSTOMER_PARTIAL_INVOICE_CANCELLATION||
|CUSTOMER_FINAL_INVOICE||
|CUSTOMER_FINAL_INVOICE_CANCELLATION||
|CUSTOMER_CREDIT_NOTE_WITH_STOCK||
|CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK||
|CUSTOMER_INVOICE_CANCELLATION||
|CUSTOMER_DELIVERY_INVOICE_CANCELLATION||
|CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK_CANCELLATION||
|CUSTOMER_CREDIT_NOTE_WITH_STOCK_CANCELLATION||
|CUSTOMER_RETURN_ANNOUNCEMENT||
|CUSTOMER_GOODS_RETURN||
|SUPPLIER_PRICE_REQUEST||
|SUPPLIER_ORDER||
|SUPPLIER_DELIVERY_DOCUMENT||
|SUPPLIER_INVOICE||
|SUPPLIER_DELIVERY_INVOICE||
|SUPPLIER_CREDIT_NOTE_WITH_STOCK||
|SUPPLIER_CREDIT_NOTE_WITHOUT_STOCK||
|SUPPLIER_DEPOSIT_INVOICE||
|SUPPLIER_PROGRESS_INVOICE||
|SUPPLIER_PARTIAL_INVOICE||
|SUPPLIER_FINAL_INVOICE||
|COMMISSION_SETTLEMENT||
|COMMISSION_SETTLEMENT_CANCELLATION||
|COMMISSION_STATEMENT||
|SUPPLIER_COMMISSION_CREDIT_NOTE||
|SUPPLIER_COMMISSION_CREDIT_NOTE_CANCELLATION||
|CUSTOMER_SUBSCRIPTION_CONTRACT||
|CUSTOMER_CALL_OFF_CONTRACT||
|SUPPLIER_ORDER_CONTRACT||
|POS_CASH_JOURNAL_OPENING||
|POS_CASH_RECEIPT||
|POS_RETURN_CASH_RECEIPT||
|POS_CASH_JOURNAL_DEPOSIT||
|POS_CASH_JOURNAL_EXPENSE||
|POS_CASH_JOURNAL_DEPOSIT_CANCELLATION||
|POS_CASH_JOURNAL_EXPENSE_CANCELLATION||
|POS_CASH_JOURNAL_WITHDRAWAL||
|POS_CASH_JOURNAL_WITHDRAWAL_CANCELLATION||
|POS_CASH_JOURNAL_CLOSING||
|FABRICATION_ORDER||


## EDocumentQualifier

| Value | Description |
| :---- | :---------- |
|SALE||
|PURCHASE||
|COMMISSION||
|POINT_OF_SALE||
|SALES_CONTRACT||
|PURCHASE_CONTRACT||
|FABRICATION||
|RMA||


## EDocumentTransition

| Value | Description |
| :---- | :---------- |
|BEGIN_EDITING|Start editing|
|END_EDITING|Save|
|CANCEL_EDITING|Cancel editing|
|EDIT_ACCEPTED|Edit (for transferred document)|
|CANCEL_EDITING_ACCEPTED|Cancel editing (for transferred document)|
|SAVE_ACCEPTED|Save (for transferred document)|
|SUBMIT_TO_INVOICE_VERIFICATION|Submit to invoice verification|
|APPROVE_INVOICE|Approve invoice|
|REJECT_INVOICE|Reject invoice|
|CREATE_NEW_VERSION|Create new version|
|ORDER_IN_PICKING|Transfer order to picking|
|ORDER_RESET_FROM_PICKING|Reset order from picking|
|ORDER_CLOSE_REMAINING|Complete order|
|ORDER_REOPEN|Reopen order|
|DISSOLVE|Dissolve document|
|CANCEL_POS_RECEIPT|Cancel receipt|
|PLAN_FABRICATION|Plan fabrication|
|PLAN_OUT_FABRICATION|Remove fabrication from planning|
|START_FABRICATION|Start fabrication|
|CANCEL_FABRICATION|Cancel fabrication|
|UPDATE_WHILE_IN_FABRICATION||
|PAUSE_FABRICATION|Pause fabrication|
|RESUME_FABRICATION|Resume fabrication|
|COMPLETE_FABRICATION|Finish fabrication|
|RESTART_FABRICATION|Restart fabrication|
|START_FABRICATION_QA|Start QA inspection|
|START_PROCESSING_FABRICATION_QA||
|PROCESSING_FABRICATION_QA||
|FINISH_PROCESSING_FABRICATION_QA||
|CANCEL_FABRICATION_QA|Cancel QA inspection|
|FINISH_FABRICATION_QA|Complete QA inspection|
|FINISH_FABRICATION|Complete fabrication|
|CUSTOMER_ORDER_TO_FABRICATION_ORDER|Transfer customer order to fabrication order|


## EInvoiceValidationState

| Value | Description |
| :---- | :---------- |
|NOT_VALIDATED||
|VALID||
|NOT_VALID||


## ELinebreakType

| Value | Description |
| :---- | :---------- |
|CR_LF||
|CR||
|LF||


## EN16931Origin

| Value | Description |
| :---- | :---------- |
|FROM_BILLING_ADDRESS||
|FROM_DEFAULT_ADDRESS||
|FROM_ACCOUNT_PARAMS||
|FROM_BUSINESS_RELATION||
|USER_DEFINED||


## EN16931Profile

| Value | Description |
| :---- | :---------- |
|ZUGFERD||
|XRECHNUNG||
|NO_EN_PROFILE||
|NO_EINVOICE||


## EOutputType

| Value | Description |
| :---- | :---------- |
|PREVIEW|Preview output|
|PRINT|Output to the printer|
|FILE_EXPORT|File export in a selectable format|
|MAIL|Output as e-mail|
|USER_MESSAGE|Output as user message|
|DMS_ONLY|Stored in DMS only|
|SYSTEM|Triggers priority-based rule selection|


## EScriptingAuthenticationType

| Value | Description |
| :---- | :---------- |
|BASIC_AUTH||
|BEARER_TOKEN||


## EShelfDocumentDeletionState

| Value | Description |
| :---- | :---------- |
|NOT_YET||
|PREPARE_DELETE||
|FILE_DELETED||
|MANUALLY_RETAIN||


## EWorkflowInstanceState

| Value | Description |
| :---- | :---------- |
|CREATED|Created|
|IN_PROCESS|In progress|
|COMPLETED_SUCCESSFULLY|Completed successfully|
|COMPLETED_WITH_FAILURE|Failed|
|ERRONEOUS|Erroneous|
|ABORTED_CRASHED|Aborted after crash|
|ABORTED_MANUALLY|Aborted manually|
|CRASHED|Crashed|
|WAITING|Waiting|
|INTERRUPTED|Interrupted|


## EavAccount
### Description
Custom fields


## EavAccountaddress
### Description
Custom fields


## EavAccountlisting
### Description
Custom fields


## EavAccountperson
### Description
Custom fields


## EavArticle
### Description
Custom fields


## EavArticleListing
### Description
Custom fields


## EavArticleListingDescription
### Description
Custom fields


## EavArticleserialnumber
### Description
Custom fields


## EavAsset
### Description
Custom fields


## EavContact
### Description
Custom fields


## EavCrmactivity
### Description
Custom fields


## EavCrmdeal
### Description
Custom fields


## EavCrmproject
### Description
Custom fields


## EavCrmtask
### Description
Custom fields


## EavCrmtaskform
### Description
Custom fields


## EavDocument
### Description
Custom fields


## EavDocumentline
### Description
Custom fields


## EavDocumentlinecomponent
### Description
Custom fields


## EavFabrication
### Description
Custom fields


## EavFabricationline
### Description
Custom fields


## EavFabricationlinecomponent
### Description
Custom fields


## EavProductgroup
### Description
Custom fields


## EavProductmaingroup
### Description
Custom fields


## EavSalesagent
### Description
Custom fields


## EavShelfdocument
### Description
Custom fields


## EavShelfshare
### Description
Custom fields


## EavTextenumeration
### Description
Custom fields


## EavVariantattributelisting
### Description
Custom fields


## EavVariantvaluelisting
### Description
Custom fields


## ExcessCallOffRule

| Value | Description |
| :---- | :---------- |
|NOT_ALLOWED||
|WITH_WARNING||
|WITHOUT_CHECK||


## ExchangeRateOrigin

| Value | Description |
| :---- | :---------- |
|AUTOMATIC||
|AUTOMATIC_FOR_CURRENT_DATE||
|USER_DEFINED||


## ExternalDocumentShippingCost
### Description
Shipping costs of an externally created document including the supplied taxes

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleId|ID of the shipping cost article|No|
|_number_|grossAmount|Gross amount of the shipping costs|No|
|_number_|netAmount|Net amount of the shipping costs|No|
|[Long](#long)|taxRateId|ID of the tax rate (only for taxable documents)|No|
|[DocumentTaxType](#documenttaxtype)|taxType|Tax type (default: VAT)|No|
|_number_|taxValue|Tax amount (only for taxable documents)|No|



## ExternalDocumentWithTaxesLine
### Description
Line of an externally created document including the supplied taxes

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleId|ID of the article|No|
|_number_|grossAmount|Gross line amount|No|
|_number_|netAmount|Net line amount|No|
|_number_|price|Net unit price|No|
|_number_|quantity|Quantity|No|
|[Long](#long)|taxRateId|ID of the tax rate (only for taxable documents)|No|
|[DocumentTaxType](#documenttaxtype)|taxType|Tax type (default: VAT)|No|
|_number_|taxValue|Tax amount (only for taxable documents)|No|



## ExternalDocumentWithTaxesRequest
### Description
Details for importing an externally created document

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|accountId|ID of the account|No|
|[BillingType](#billingtype)|billingType|Billing mode (gross/net)|No|
|[JsonNode](#jsonnode)|custom|Custom fields of the document|No|
|[ScriptingDate](#scriptingdate)|documentDate|Document date|No|
|_string_|documentTypeKey|Key of the document type|No|
|_string_|externalIdentifier|Identifier of the transaction in the external system|No|
|_string_|externalNumber|Document number of the external system|No|
|Array<[ExternalDocumentWithTaxesLine](#externaldocumentwithtaxesline)>|lines|Document lines including the supplied taxes|No|
|[ExternalDocumentShippingCost](#externaldocumentshippingcost)|shippingCost|Shipping costs as a separate shipping cost line|No|
|_string_|taxIdentificationNumber|VAT ID of the recipient (e.g. for a tax-exempt intra-community delivery)|No|
|_boolean_|taxable|Taxable? true = with taxes, false = tax-exempt (no tax lines). null = take the tax status from the customer master data.|No|



## FabricationComponentForProduction

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleSerialNumberId|Serial number identifier.|No|
|[Long](#long)|documentLineComponentId|Component identifier.|No|
|_number_|quantity|Quantity to use.|No|
|[Long](#long)|serialNumberId|Serial number to produce the component is used for.|No|



## FabricationDefectiveRequest

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|createLineForReproduction|Should a new line be created for reproducing the defective articles?|No|
|_number_|quantity|Quantity that is (no longer) defective.|No|
|Array<[SerialNumberWithQuantityApi](#serialnumberwithquantityapi)>|serialNumberIdsWithQuantity|Serial numbers that are (no longer) defective.|No|



## FabricationOfComponents

| Value | Description |
| :---- | :---------- |
|NEVER||
|COMPLETELY_IF_NECESSARY||
|REQUIRED_QUANTITY_IF_NECESSARY||
|ALWAYS||


## FabricationProduceRequest

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|autoCommitComponents|Confirm the material automatically.|No|
|Array<[FabricationComponentForProduction](#fabricationcomponentforproduction)>|componentsForProduction|Material to use for the fabrication.|No|
|[Long](#long)|documentLineId|Identifier of the line to produce.|No|
|_number_|quantity|Quantity to produce.|No|
|Array<[FabricationSerialNumber](#fabricationserialnumber)>|serialNumbers|Serial numbers to produce.|No|



## FabricationRemainingComponent

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|articleRef|Article.|No|
|[Long](#long)|documentLineComponentId|Component identifier.|No|
|[ArticleSerialNumber](#articleserialnumber)|lineSerialNumber|Serial number to produce the component belongs to.|No|
|_number_|quantity|Open quantity.|No|
|[ArticleSerialType](#articleserialtype)|serialType|Serial type.|No|



## FabricationRevertRequest

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|autoRevertComponents|Cancel the material automatically.|No|
|Array<[FabricationComponentForProduction](#fabricationcomponentforproduction)>|componentsToRevert|Material to cancel.|No|
|[Long](#long)|documentLineId|Identifier of the line to cancel.|No|
|_number_|quantity|Quantity to cancel.|No|
|Array<[FabricationSerialNumber](#fabricationserialnumber)>|serialNumbers|Serial numbers to cancel.|No|



## FabricationSerialNumber

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ScriptingDate](#scriptingdate)|expiryDate|Best-before or expiry date.|No|
|_string_|note|Note.|No|
|_number_|quantity|Deviating quantity for lots.|No|
|_string_|serialNumber1|Serial number 1.|No|
|_string_|serialNumber2|Serial number 2.|No|
|[Long](#long)|serialNumberId|Identifier of the serial number to produce (only for the targeted production of serial numbers that are already defined).|No|



## FabricationSerialNumberLabelingType

| Value | Description |
| :---- | :---------- |
|QUERY_ON_START||
|QUERY_ON_FINISH||
|INHERITANCE||
|AUTOMATICALLY_ON_START||
|AUTOMATICALLY_ON_FINISH||


## Group

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is the group active?|No|
|_string_|description|Description of this Group|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Label of this Group|No|
|Array<[ApiObjectReference](#apiobjectreference)>|roles|roles associated with this group|No|
|Array<[ApiObjectReference](#apiobjectreference)>|users|users associated with this group|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ImportDataMap
### Description
Data to import


## JsonNode


## LanguageCodeOrigin

| Value | Description |
| :---- | :---------- |
|FROM_DELIVERY_ADDRESS||
|FROM_BILLING_ADDRESS||
|FROM_DEFAULT_ADDRESS||
|FROM_RETURN_DELIVERY_ADDRESS||
|FROM_MY_COMPANY||


## ListingState

| Value | Description |
| :---- | :---------- |
|DISABLED||
|NEED_SYNCHRONIZE||
|QUEUED_FOR_SYNCHRONIZE||
|SYNCHRONIZED||
|ERRONEOUS||
|NEED_DELETION||
|QUEUED_FOR_DELETION||


## LocalizedTextTemplateContent

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|content|Text|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|languageCodeIsoAlpha2|Text language.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## Long
### Description
Represents a 64-bit Java `long` (positive or negative) as number or string.
### Alias definition
`number | `${number}``


## MetaInfo

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ScriptingDateTime](#scriptingdatetime)|createdAt|Created At Timestamp|Yes|
|[Long](#long)|createdFrom|TenantUser-Identifier of the creator|Yes|
|[ScriptingDateTime](#scriptingdatetime)|updatedAt|Last Updated AT Timestamp|Yes|
|[Long](#long)|updatedFrom|TenantUser-Identifier of most recent updater|Yes|



## OpenItem

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|account|account|Yes|
|_number_|balance|Balance.|Yes|
|[OpenItemBalanceState](#openitembalancestate)|balanceState|whether this open item is balanced, partially paid or open|Yes|
|[ScriptingDate](#scriptingdate)|balancedDate|balanced date of this open item (calculated)|Yes|
|_number_|baseBalance|Open amount (balance) in base currency.|No|
|_string_|baseCurrencyCode|Open item base currency (ISO-A3).|No|
|_number_|baseDepositPaymentAmount|Agreed deposit amount in base currency.|No|
|_number_|baseSumDiscount|Total of the deductions (payment discount etc.) in base currency.|No|
|_number_|baseSumDiscountableAmount|Total of the invoice amounts eligible for the payment discount in base currency.|No|
|_number_|baseSumDunnings|Total of the dunning fees and interest in base currency.|No|
|_number_|baseSumFee|General fees in base currency.|No|
|_number_|baseSumPayments|Total of the payments in base currency.|No|
|_number_|baseSumTotalAmount|Total sum of the invoice amounts in base currency.|No|
|[ApiObjectReference](#apiobjectreference)|basisPaymentTermRef|Original payment term.|No|
|[OpenItem$BookingAccountType](#openitembookingaccounttype)|bookingAccountType|Booking to a supplier or a customer for manual open items.|Yes|
|_boolean_|canBeReopened|Can this open item be reopened?|No|
|_string_|comment|Comment.|No|
|[ApiObjectReference](#apiobjectreference)|creditNote|Credit note.|Yes|
|_string_|currencyCode|Open item currency (ISO-A3).|No|
|[ApiObjectReference](#apiobjectreference)|depositInvoice|Deposit invoice.|Yes|
|_boolean_|depositPayed|is the agreed deposit payed?|Yes|
|_number_|depositPaymentAmount|agreed Deposit payment amount|Yes|
|[ScriptingDate](#scriptingdate)|depositPaymentDate|agreed Deposit payment date|Yes|
|_boolean_|dunningBlock|Dunning block.|No|
|_number_|dunningCount|Number of dunning lines or dunnings for this open item.|Yes|
|_number_|dunningLevel|Dunning level.|Yes|
|[OpenItemDunningState](#openitemdunningstate)|dunningState|Dunning state.|No|
|_number_|exchangeRate|Currency exchange rate against the base currency.|No|
|_string_|externalNumber|External open item number.|Yes|
|_string_|externalPaymentReference|Payment reference from an external system|Yes|
|_number_|fullPaymentAmount|The full amount of the payment|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ApiObjectReference](#apiobjectreference)|invoice|invoice|Yes|
|_string_|number|Open item number.|Yes|
|[ApiObjectReference](#apiobjectreference)|order|order|Yes|
|[ScriptingDate](#scriptingdate)|originalPaymentDueDate|Original due date.|Yes|
|_number_|paymentAmount|Currently valid amount to be paid.|Yes|
|_boolean_|paymentBlock|Payment block.|No|
|[PaymentBlockOrigin](#paymentblockorigin)|paymentBlockOrigin|Origin of the payment block, empty as long as there is no payment block.|Yes|
|_number_|paymentDays1|How many days are given for using the first discount rule|Yes|
|_number_|paymentDays2|How many days are given for using the second discount rule|Yes|
|_number_|paymentDaysNet|Due period in days.|No|
|_number_|paymentDiscount1|How much discount can be given for speedy payment, rule 1|Yes|
|_number_|paymentDiscount1Amount|Payment discount amount 1.|No|
|[ScriptingDate](#scriptingdate)|paymentDiscount1DueDate|Due date (payment discount 1).|Yes|
|_number_|paymentDiscount2|How much discount can be given for speedy payment, rule 2|Yes|
|_number_|paymentDiscount2Amount|Payment discount amount 2.|No|
|[ScriptingDate](#scriptingdate)|paymentDiscount2DueDate|Due date (payment discount 2).|Yes|
|[PaymentDiscountOrigin](#paymentdiscountorigin)|paymentDiscountOrigin|Origin of the payment discount values (days and percentages).|No|
|[ScriptingDate](#scriptingdate)|paymentDueDate|Due date.|No|
|[OpenItem$OpenItemPaymentKind](#openitemopenitempaymentkind)|paymentKind|The kind of payment|Yes|
|[ApiObjectReference](#apiobjectreference)|paymentMethodRef|Payment method.|No|
|[OpenItemPaymentPlan](#openitempaymentplan)|paymentPlan|Payment plan.|No|
|[OpenItemPaymentState](#openitempaymentstate)|paymentState|Payment state.|No|
|[ApiObjectReference](#apiobjectreference)|paymentTemplateRef|Payment template.|No|
|_string_|performanceCountryCode|Country code of the performance country (ISO Alpha-3, settable externally when no document is present).|No|
|[ScriptingDate](#scriptingdate)|performanceDate|Performance date (settable externally when no document is present).|No|
|_string_|purpose|Payment purpose.|No|
|[OpenItem$OpenItemQualifier](#openitemopenitemqualifier)|qualifier|Does this open item belong to accounts payable or accounts receivable|Yes|
|Array<[OpenItemRecord](#openitemrecord)>|records|free payments|Yes|
|[OpenItem$OpenItemRefundType](#openitemopenitemrefundtype)|refundType|how should a refund be done?|No|
|_string_|sourceCountryCode|Country code of the country of origin (ISO Alpha-3, settable externally when no document is present).|No|
|_number_|sumDiscountableAmount|Invoice amount eligible for the payment discount.|Yes|
|_number_|sumDunnings|Total of the dunning fees and interest.|Yes|
|_number_|sumFee|General fees.|Yes|
|_number_|sumPayments|Total of the booked payments.|Yes|
|_number_|sumTotalAmount|Invoice amount.|Yes|
|Array<[TagDto](#tagdto)>|tags|List of tags|No|
|[TaxPerformanceLocationType](#taxperformancelocationtype)|taxPerformanceLocation|Performance tax situation (settable externally when no document is present).|No|
|[ApiObjectReference](#apiobjectreference)|taxRateRef|Tax rate (settable externally when no document is present).|No|
|[TaxStateType](#taxstatetype)|taxState|Tax state (settable externally when no document is present).|No|
|[ScriptingDate](#scriptingdate)|valueDate|Value date.|No|
|_boolean_|valueDateReadOnly|Value date, read-only.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## OpenItem$BookingAccountType

| Value | Description |
| :---- | :---------- |
|CUSTOMER||
|SUPPLIER||


## OpenItem$OpenItemPaymentKind

| Value | Description |
| :---- | :---------- |
|PREPAYMENT||
|PAYMENT||


## OpenItem$OpenItemQualifier

| Value | Description |
| :---- | :---------- |
|PAYABLE||
|RECEIVABLE||


## OpenItem$OpenItemRefundType

| Value | Description |
| :---- | :---------- |
|DISBURSE||
|OFFSET_LATER||


## OpenItemBalanceState

| Value | Description |
| :---- | :---------- |
|OPEN||
|PARTIALLY_BALANCED||
|BALANCED||
|OVERPAID||


## OpenItemDunningState

| Value | Description |
| :---- | :---------- |
|IN_DUNNING||
|NO_DUNNING||
|DUNNING_PAID||
|DUNNING_PARTIALLY_PAID||
|DUNNING_OVERPAID||


## OpenItemPaymentPlan

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Active.|No|
|_number_|amount|Amount.|No|
|_number_|baseAmount|Amount in base currency.|No|
|_string_|baseCurrencyCode|Payment plan base currency (ISO-A3).|No|
|_string_|currencyCode|Payment plan currency (ISO-A3).|No|
|_string_|description|Description.|No|
|[ScriptingDate](#scriptingdate)|dueDate|Due date.|No|
|_string_|dueDateCalculation|Due date rule.|No|
|[ScriptingDate](#scriptingdate)|endDate|End date.|No|
|_number_|exchangeRate|Currency exchange rate against the base currency.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|Array<[PaymentPlanManualRule](#paymentplanmanualrule)>|manualRuleEntries|Manual booking presets.|No|
|[OpenItemPaymentPlan$PaymentPlanType](#openitempaymentplanpaymentplantype)|paymentPlanType|Payment plan type.|No|
|[ScriptingDate](#scriptingdate)|startDate|Start date.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## OpenItemPaymentPlan$PaymentPlanType

| Value | Description |
| :---- | :---------- |
|RULE||
|MANUAL||


## OpenItemPaymentState

| Value | Description |
| :---- | :---------- |
|NO_PAYMENT||
|PAYMENT_CREATED||
|PAYMENT_TRANSFERRED||
|PAYMENT_COMMITTED||


## OpenItemRecord

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accountBankdetailsRef|company account bankdetails|Yes|
|_number_|amount|record amount|Yes|
|[ApiObjectReference](#apiobjectreference)|bankAccountRef|Bank account of the transaction.|Yes|
|_number_|baseAmount|Booking amount in base currency.|No|
|_string_|baseCurrencyCode|Open item base currency (ISO-A3).|No|
|_number_|baseDiscountAmount|Deduction amount in base currency.|No|
|_number_|baseDiscountableAmount|Total amount eligible for the payment discount in base currency.|No|
|_number_|baseDunningFee|Dunning fees in base currency.|No|
|_number_|baseDunningInterest|Dunning interest in base currency.|No|
|_number_|baseTotalAmount|Total amount in base currency.|No|
|[Long](#long)|bookingRecordId|ref to the financialBookingRecord|Yes|
|[OpenItemRecord$BookingType](#openitemrecordbookingtype)|bookingType|Booking type of the open item record (derived from the origin and the booking type).|Yes|
|[ApiObjectReference](#apiobjectreference)|businessTransaction|Business transaction.|Yes|
|_string_|comment|comment|Yes|
|_string_|currencyCode|Open item currency (ISO-A3).|No|
|_number_|discountAmount|record discount amount|Yes|
|_number_|discountableAmount|record discountable amount|Yes|
|[ApiObjectReference](#apiobjectreference)|document|document |Yes|
|_number_|dunningLvl|Dunning level.|Yes|
|_number_|exchangeRate|Currency exchange rate against the base currency.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|locked|locked|Yes|
|_string_|number|Process number that led to the booking.|Yes|
|[OpenItemRecord$RecordOrigin](#openitemrecordrecordorigin)|origin|origin for this record|Yes|
|[ApiObjectReference](#apiobjectreference)|paymentMethod|payment-method |Yes|
|[OpenItemRecord$RecordQualifier](#openitemrecordrecordqualifier)|qualifier|qualifier of open item|Yes|
|[ScriptingDate](#scriptingdate)|recordDate|record date|Yes|
|_string_|recordReferenceNumber|record reference number|Yes|
|_boolean_|revertable|revertable|Yes|
|[Long](#long)|revertedByRecordId|Identifier of the record that cancelled this one.|Yes|
|_number_|totalAmount|record total amount|Yes|
|_number_|transactionAmount|Amount in the currency of the assigned bank transaction, converted with the book exchange rate of the open item for foreign currencies.|Yes|
|[Long](#long)|transactionId|Identifier of the transaction that caused this record.|Yes|
|[ApiObjectReference](#apiobjectreference)|transactionRef|bank transaction details|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## OpenItemRecord$BookingType

| Value | Description |
| :---- | :---------- |
|PAYABLE||
|RECEIVABLE||
|PAYMENT_PAYABLE||
|PAYMENT_RECEIVABLE||
|PAYMENT_PAYABLE_DISSOLVED||
|PAYMENT_RECEIVABLE_DISSOLVED||
|DUNNING_PAYABLE||
|DUNNING_RECEIVABLE||
|DUNNING_PAYABLE_DISSOLVED||
|DUNNING_RECEIVABLE_DISSOLVED||


## OpenItemRecord$RecordOrigin

| Value | Description |
| :---- | :---------- |
|DOCUMENT||
|PAYMENT||
|PAYMENT_DISSOLVED||
|REIMBURSEMENT||
|REIMBURSEMENT_DISSOLVED||
|MANUAL_CLOSURE||
|MANUAL_REOPENING||
|DUNNING||
|DUNNING_DISSOLVED||
|DUNNING_INTEREST_REVERSAL||
|IMPORT||
|PAYMENT_PLAN||
|PAYMENT_PLAN_ENTRY||
|PAYMENT_IMPORT||
|IMPORT_DUNNING||
|CLEARING||
|CLEARING_DISSOLVED||
|DEPOSIT||
|CREDIT_NOTE||
|BALANCE_ADJUSTMENT||
|FEE||
|DUNNING_PAYMENT||
|DUNNING_PAYMENT_DISSOLVED||
|POS_PAYMENT||
|VOUCHER_PAYMENT||
|VOUCHER_PAYMENT_DISSOLVED||


## OpenItemRecord$RecordQualifier

| Value | Description |
| :---- | :---------- |
|PAYABLE||
|RECEIVABLE||
|PAYMENT_RECEIVED||
|PAYMENT_SENT||
|PAYMENT_RECEIVED_REVERTED||
|PAYMENT_SENT_REVERTED||
|DUNNING_RECEIVABLE||
|DUNNING_PAYABLE||
|DUNNING_RECEIVABLE_REVERTED||
|DUNNING_PAYABLE_REVERTED||


## OrderStackProcessingType

| Value | Description |
| :---- | :---------- |
|NO_PICKING||
|ACCORDING_TO_CRITERIA||
|ONLY_FULL_ORDER||
|ONLY_FULL_ORDER_LINES||
|AVAILABLE_QUANTITIES||
|NO_PROCESSING||
|FULL_ORDER_LINES_MAX_TWO_PARTIAL_DELIVERIES||
|AVAILABLE_QUANTITIES_MAX_TWO_PARTIAL_DELIVERIES||
|FULL_ORDER_LINES_MAX_THREE_PARTIAL_DELIVERIES||
|AVAILABLE_QUANTITIES_MAX_THREE_PARTIAL_DELIVERIES||
|AVAILABLE_QUANTITIES_FINISH_ORDER||


## OutputModuleScriptingResponse
### Description
Response used by the script to override the resolved output behaviour

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[OutputTargetFormat](#outputtargetformat)|exportFormat|Export format, required for outputType = FILE_EXPORT|No|
|_string_|outputLocale|Overrides the output locale as a language tag (e.g. "de" or "de-DE")|No|
|_number_|outputQuantity|Number of copies to output, overrides output quantity from output rules|No|
|[EOutputType](#eoutputtype)|outputType|Overrides the requested output type|No|



## OutputQueueRecipientEmbedded$DeliveryType

| Value | Description |
| :---- | :---------- |
|TO||
|CC||
|BCC||


## OutputTargetFormat

| Value | Description |
| :---- | :---------- |
|XLSX||
|PDF||
|HTML||
|JSON_RAW||
|REPORT_TEMPLATE||
|INVOICE||


## PaymentAdviceMode

| Value | Description |
| :---- | :---------- |
|NONE||
|ALWAYS||
|ON_PURPOSE_OVERFLOW||


## PaymentBlockOrigin

| Value | Description |
| :---- | :---------- |
|PARAMETER||
|MANUAL||
|DOCUMENT_EDITING||


## PaymentDiscountOrigin

| Value | Description |
| :---- | :---------- |
|FROM_PAYMENT_TERM||
|FROM_ACCOUNT||
|USER_DEFINED||


## PaymentMethod

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is this active?|No|
|[ApiObjectReference](#apiobjectreference)|businessTransaction|Business transaction.|No|
|_boolean_|closeCustomerAccountType|Close the debtor open item?|No|
|_boolean_|closePayable|Close the payable open item?|No|
|_boolean_|closeReceivable|Close the receivable open item?|No|
|_boolean_|closeSupplierAccountType|Close the creditor open item?|No|
|_number_|daysToAddForDirectDebit|Additional days for the first direct debit.|No|
|_number_|daysToAddForFollowup|Additional days for the recurring direct debit.|No|
|_string_|description|description|No|
|_boolean_|dunnable|dunnable|No|
|_string_|externalPaymentId|external Payment Id|No|
|[ApiObjectReference](#apiobjectreference)|factoringAccount|Account used for factoring. Only allowed when the payment type is FACTORING.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|label for this payment method|No|
|[BankPaymentType](#bankpaymenttype)|paymentType|Payment Type|No|
|_string_|printDescription|printDescription|No|
|Array<[DocumentTypeTerm](#documenttypeterm)>|translations|translations|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## PaymentPlanManualRule

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|amount|Amount.|No|
|_number_|baseAmount|Amount in base currency.|No|
|_string_|baseCurrencyCode|Base currency (ISO-A3).|No|
|_string_|currencyCode|Currency (ISO-A3).|No|
|[ScriptingDate](#scriptingdate)|dueDate|Due date.|No|
|_number_|exchangeRate|Currency exchange rate against the base currency.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|processed|Already processed.|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## PaymentTerm

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is this active?|No|
|_boolean_|considerForCreditLimit|Is this considered for the credit limit?|No|
|_string_|description|description|No|
|_boolean_|dunningBlock|Dunning block.|No|
|_string_|externalPaymentId|external Payment Id|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|label for this payment term|No|
|_number_|paymentDays1|Days for Discount 1 |No|
|_number_|paymentDays2|Days for Discount 2 |No|
|_number_|paymentDaysNet|Days for net payment |No|
|_number_|paymentDiscount1|Percent for Discount 1 |No|
|_number_|paymentDiscount2|Percent for Discount 2 |No|
|[PaymentType](#paymenttype)|paymentType|payment type|No|
|_string_|printDescription|printDescription|No|
|[ApiObjectReference](#apiobjectreference)|remainingTermRef|Payment term an invoice receives instead of an inherited prepayment or deposit term; must be a regular payment|No|
|Array<[DocumentTypeTerm](#documenttypeterm)>|translations|translations|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## PaymentTermRef

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Active.|Yes|
|_string_|description|a short description|Yes|
|[Long](#long)|id|Identifier|No|
|_string_|label|a label|Yes|
|[PaymentType](#paymenttype)|paymentType|payment type|No|



## PaymentType

| Value | Description |
| :---- | :---------- |
|PREPAYMENT||
|PAYMENT||
|DEPOSIT||


## PersonGenderType

| Value | Description |
| :---- | :---------- |
|MALE||
|FEMALE||
|ETC||


## PickTrolley

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|currentPicklistId|The trolley currently belongs to this picklist.|Yes|
|_string_|description|Trolley description.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|_string_|identifier|Barcode for selecting the trolley.|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Trolley label.|No|
|Array<[PickTrolleyBox](#picktrolleybox)>|pickTrolleyBoxes|Boxes belonging to this trolley.|No|
|[ApiObjectReference](#apiobjectreference)|pickTrolleyGroupRef|The trolley belongs to this pick trolley group.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|picklistTemplateRefs|Picklist templates that can be used to create picklists for the trolley on the mobile device.|No|
|[ApiObjectReference](#apiobjectreference)|processedByUserRef|User processing the picklist.|Yes|
|[PickTrolleyState](#picktrolleystate)|state|Trolley status.|Yes|
|[StorageBinRef](#storagebinref)|storageBinRef|Storage bin this pick trolley is assigned to.|No|
|[PickTrolleyType](#picktrolleytype)|type|Trolley type.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## PickTrolleyBox

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|currentDocumentId|Document currently being picked.|No|
|_string_|description|Box description.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|_string_|identifier|Barcode for selecting the box.|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Box label.|No|
|[Long](#long)|pickTrolleyId|The box belongs to this pick trolley.|No|
|[PickTrolleyBoxState](#picktrolleyboxstate)|state|Box status.|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## PickTrolleyBoxState

| Value | Description |
| :---- | :---------- |
|NOT_ACTIVE||
|AVAILABLE||
|RESERVED_FOR_ORDER||
|IN_PICKING||
|READY_FOR_PACKING||
|READY_FOR_SHIPPING||
|WAITING_FOR_DELIVERY_DOCUMENT_AND_SHIPPING_LABEL||
|WAITING_FOR_DELIVERY_DOCUMENT||
|WAITING_FOR_SHIPPING_LABEL||


## PickTrolleyState

| Value | Description |
| :---- | :---------- |
|NOT_ACTIVE||
|AVAILABLE||
|CONTAINS_GOODS||
|RESERVED_FOR_PICKLIST||
|IN_PICKING||
|PAUSED_IN_PICKING||
|READY_FOR_PACKING||
|IN_PACKING||
|PAUSED_IN_PACKING||
|READY_FOR_SHIPPING||
|WAITING_FOR_SHIPPING_DOCUMENTS||


## PickTrolleyType

| Value | Description |
| :---- | :---------- |
|FREE_COLLECTION||
|FOR_ROLLING_ORDER_PICKING||
|FOR_CONSOLIDATION||


## PickingArticleProcessing

| Value | Description |
| :---- | :---------- |
|FREE||
|SCAN_ONCE||
|SCAN_ALWAYS||


## PickingDeviatingQuantity

| Value | Description |
| :---- | :---------- |
|ALLOW_ONLY_ORDERED_QUANTITY||
|ALLOW_MINOR_QUANTITY||
|ALLOW_OVER_DELIVERY||
|ALLOW_DEVIATING_QUANTITY||


## PickingType

| Value | Description |
| :---- | :---------- |
|FAST_ORDER_PICKING||
|SINGLE_ORDER_PICKING||
|WMS_LITE_SINGLE_ORDER_PICKING||
|COLLECTIVE_ORDER_PICKING||
|ROLLING_ORDER_PICKING||
|CONSOLIDATION||
|REPLENISHMENT||
|FABRICATION||
|REPAIR_AND_SERVICE||
|MISSING_GOODS_PICKING||
|INCORRECTLY_PICKED_GOODS||


## Picklist

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|Array<[PicklistLine](#picklistline)>|lines|Picklist lines.|No|
|_string_|number|Picklist number.|No|
|[ScriptingDateTime](#scriptingdatetime)|pickingFinishedAt|Time the picking process was finished.|No|
|[ScriptingDateTime](#scriptingdatetime)|pickingStartedAt|Time the picking process was started.|No|
|[ApiObjectReference](#apiobjectreference)|pickingUserRef|User performing the picking process.|No|
|[PicklistState](#pickliststate)|state|Picklist status.|No|
|[ApiObjectReference](#apiobjectreference)|targetStorageRef|Target storage for the replenishment.|Yes|
|[PicklistTemplate](#picklisttemplate)|usedTemplate|Template used to create the picklist.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## PicklistLine

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ProductArticleRef](#productarticleref)|articleRef|Article.|No|
|Array<[PicklistLineBooking](#picklistlinebooking)>|bookings|Bookings for this line.|No|
|Array<[PicklistLineComponent](#picklistlinecomponent)>|components|Line components, if this line is an assembly.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[PicklistLineType](#picklistlinetype)|lineType|Line type.|No|
|[ApiObjectReference](#apiobjectreference)|pickTrolleyBoxRef|Pick box this line is to be picked with.|No|
|_number_|quantity|Line quantity.|No|
|_number_|quantityCollected|Picked line quantity.|No|
|_number_|quantityPacked|Packed line quantity.|No|
|[Long](#long)|sourceDocumentId|Source document identifier.|No|
|[Long](#long)|sourceDocumentLineId|Source document line identifier.|No|
|[PicklistLineState](#picklistlinestate)|state|Line status.|No|
|[ApiObjectReference](#apiobjectreference)|storageRef|Storage.|No|
|[Long](#long)|targetDocumentId|Target document identifier.|No|
|[Long](#long)|targetDocumentLineId|Target document line identifier.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## PicklistLineBooking

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|preset|Booking preset?|No|
|_number_|quantity|Quantity to book (picked).|No|
|_number_|quantityPacked|Quantity to book (packed).|No|
|[ArticleSerialNumber](#articleserialnumber)|serialNumber|Serial number.|No|
|_string_|storageBinDisplayName|Storage bin display name.|Yes|
|[Long](#long)|storageBinId|Identifier of the storage bin booked to.|No|



## PicklistLineComponent

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|articleAlternativeName|Deviating article name.|Yes|
|_string_|articleDescription|Article description.|Yes|
|[Long](#long)|articleId|Article identifier.|No|
|_string_|articleName|Article name.|Yes|
|_string_|articleNumber|Article number.|Yes|
|Array<[PicklistLineBooking](#picklistlinebooking)>|bookings|Bookings for this component.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[Long](#long)|picklistLineId|Picklist line identifier.|No|
|_number_|position|Component position in the assembly.|No|
|_number_|quantity|Line quantity.|No|
|_number_|quantityCollected|Picked line quantity.|No|
|_number_|quantityPacked|Packed line quantity.|No|
|_number_|quantityPerAssemblyGroup|Quantity per assembly (if the picklist line is an assembly).|No|
|[Long](#long)|sourceDocumentLineComponentId|Component identifier of the source document line.|No|
|[Long](#long)|targetDocumentLineComponentId|Component identifier of the target document line.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## PicklistLineState

| Value | Description |
| :---- | :---------- |
|IN_CREATION||
|CREATED||
|NEWLY_ADDED||
|PICKED||
|NEWLY_ADDED_AND_PICKED||
|WAITING_FOR_SHIPPING_DOCUMENTS||
|CANCELLED||
|FINISHED||


## PicklistLineType

| Value | Description |
| :---- | :---------- |
|ARTICLE||
|ASSEMBLY_GROUP||


## PicklistScriptType

| Value | Description |
| :---- | :---------- |
|CONNECT_PICK_BOXES_TO_PICKLIST_LINE||


## PicklistState

| Value | Description |
| :---- | :---------- |
|IN_CREATION||
|CREATED||
|PAUSED_IN_PICKING||
|IN_PICKING||
|PICKED||
|PAUSED_IN_PACKING||
|IN_PACKING||
|CANCELLED||
|FINISHED||


## PicklistTemplate

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is Template active?|Yes|
|_boolean_|defaultTemplate|Is this a default template?|No|
|_string_|description|Template description.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Template name.|No|
|[PicklistTemplate$OrderSelectionOptions](#picklisttemplateorderselectionoptions)|orderSelectionOptions|Options for selecting orders for the picklist.|No|
|[PickingType](#pickingtype)|pickingType|Picking type.|No|
|[PicklistTemplate$PicklistCreationOptions](#picklisttemplatepicklistcreationoptions)|picklistCreationOptions|Options for creating the picklist.|No|
|[PicklistTemplate$PicklistProcessingOptions](#picklisttemplatepicklistprocessingoptions)|picklistProcessingOptions|Options for processing picklists.|No|
|Map<[PicklistScriptType](#picklistscripttype),[PicklistTemplate$PicklistScript](#picklisttemplatepicklistscript)>|picklistScripts|Scripts for creating and processing picklists.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## PicklistTemplate$DateRange

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|allowEmpty|The date range may be empty.|No|
|_string_|from|Date from (optionally as a relative date).|No|
|_string_|to|Date to (optionally as a relative date).|No|



## PicklistTemplate$OrderSelectionOptions

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_Array<string>_|additionalExistsStatementsInVql|Additional exists statements in VQL.|No|
|_boolean_|allowOnlyDefinedDeliveryMethods|May only valid delivery methods be used?|No|
|_string_|alternativeSelectionInVql|Alternative selection in VQL.|No|
|[PicklistTemplate$DateRange](#picklisttemplatedaterange)|confirmedDeliveryDateRange|Selection by the confirmed delivery date range.|No|
|[PicklistTemplate$DateRange](#picklisttemplatedaterange)|deliveryDateRange|Selection by the delivery date range.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|deliveryMethodRefs|Valid delivery methods.|No|
|[PicklistTemplate$DateRange](#picklisttemplatedaterange)|documentDateRange|Selection by the document date range.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|documentTypeRefs|Document types of the document category "customer order".|No|
|_number_|maxArticleCountPerOrder|Maximum number of articles per order.|No|
|[Long](#long)|maxOrderCount|Only for single picking and consolidation: maximum number of orders to transfer. Applies to each picklist if createMultiplePicklists is set.|No|
|_number_|maxOrderValue|Maximum order value.|No|
|_number_|maxShippingWeightPerOrder|Maximum shipping weight per order.|No|
|_number_|maxTotalVolumePerOrderInCCM|Maximum total volume per order (in cubic centimeters).|No|
|_number_|minArticleCountPerOrder|Minimum number of articles per order.|No|
|_boolean_|onlyFullDeliverableOrderLines|Only fully deliverable lines.|No|
|_boolean_|onlyFullDeliverableOrders|Only fully deliverable orders.|No|
|[Long](#long)|salesChannelId|Identifier of the salesChannel considered in the selection.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|storageAreaRefs|Valid storage areas.|No|



## PicklistTemplate$PicklistCreationOptions

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|createMultiplePicklists|Only for consolidation, collective and fast picking: create as many picklists per run as needed to transfer all matching orders. The maximum number of orders then applies to each picklist.|No|
|_string_|cycleToCreatePicklistsCronExpression|Cycle for creating picklists (for background jobs, as a Quartz cron expression) (https://www.freeformatter.com/cron-expression-generator-quartz.html).|No|
|[ApiObjectReference](#apiobjectreference)|fastOrderPickingTemplateToUseRef|Template to use for creating picklists for quick picking.|No|
|_boolean_|firstCreateFastOrderPickingPicklists|Should picklists for the quick picking be created first?|No|
|[Long](#long)|maxPicklistLineCount|Maximum number of picklist lines.|No|
|[Long](#long)|maxQuantityOfOrderLineForFastOrderPicking|Maximum order line quantity for quick-picking picklists.|No|
|[ApiObjectReference](#apiobjectreference)|orderPickingTrolleyGroupRef|Pick trolley group to use.|No|
|[ApiObjectReference](#apiobjectreference)|orderPickingTrolleyRef|Pick trolley to use.|No|
|[ApiObjectReference](#apiobjectreference)|picklistOutputReportGroupRef|Which report group the picklist is printed with.|No|
|_boolean_|printLabelsOnCreation|Should the labels be printed automatically after the creation?|No|
|_boolean_|printPicklist|Should the picklist be printed?|No|
|_boolean_|sortByRoutePosition|Sort the picklist lines by route position.|No|
|_boolean_|specifySerialWithOldestExpiryDate|For serial articles with an expiry or best-before date: predefine the oldest series in the picklist.|No|
|_boolean_|specifyStorageBins|Predefine the storage bins.|No|
|_boolean_|useAllAvailOrderPickingTrolleys|Should all available pick trolleys be used?|No|



## PicklistTemplate$PicklistProcessingOptions

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|allowFullConfirmation|Allow collective confirmation.|No|
|_boolean_|allowPickingOfNonInventoryManagedArticles|Should articles without stock management be picked?|No|
|_boolean_|allowPickingOfServiceArticles|Should services be picked?|No|
|_boolean_|allowSkipPosition|Is skipping lines allowed?|No|
|_boolean_|alwaysRequireScanOfStorageBin|Storage bins must be recorded despite a predefined value.|No|
|_boolean_|alwaysShowDeliveryMethod|Always show the delivery term in the dialogs.|No|
|[PickingArticleProcessing](#pickingarticleprocessing)|articleScanRequirement|May articles be recorded only by scanning (or also by entering the article number)?|No|
|_boolean_|assemblyGroupAtOnce|Pick assemblies as a whole.|No|
|_boolean_|autoDeterminationOfLots|Confirm lots automatically when they are predefined or were already recorded during picking.|No|
|_boolean_|autoPickingFinishAfterLastArticleInOrder|Automatic completion after the last article of the current order.|No|
|_boolean_|autoPrintDeliveryDocument|Should the delivery documents be printed automatically after the picking is completed?|No|
|_boolean_|autoPrintShippingLabel|Should the parcel labels be printed automatically after the picking is completed?|No|
|_boolean_|blockIfMaximumPackageWeightIsExceeded|Block exceeding the maximum parcel weight?|No|
|_boolean_|confirmProcessingErrorsManually|Must processing errors first be confirmed manually by the user?|No|
|[PickingDeviatingQuantity](#pickingdeviatingquantity)|deviatingQuantity|Picking of deviating quantities.|No|
|_boolean_|executeAfterCommitActions|Perform an automatic action (e.g., stock transfer) after picking.|No|
|_boolean_|hideTargetQuantityInViews|Hide the target quantities in the dialogs?|No|
|_boolean_|printLabelAfterPicking|Should the labels be printed automatically when the picking is completed?|No|
|_boolean_|printLabelOnCompleteOrder|Should the labels be printed automatically when the order is completed?|No|
|_boolean_|printLabelOnScan|Should the labels be printed automatically during the recording?|No|
|_boolean_|scanDeliveryDocumentAndShippingLabelOnFinish|Only for consolidation: scan the delivery document and the shipping label to complete.|No|
|_boolean_|scanPickTrolleyBoxToConfirmPickedArticle|Rolling picking and consolidation: during picking the box has to be confirmed by scanning after an article is scanned.|No|
|_boolean_|showShippingFormOnPickingFinish|Show the shipping dialog on completion.|No|
|_boolean_|useDigitalPicklist|Use the digital picklist: only the lines are shown in the frontend and confirmed by tapping or swiping.|No|
|_boolean_|usePickNPack|Use pick and pack.|No|
|_boolean_|useSalesUnit|Use the sales unit as the default quantity.|No|



## PicklistTemplate$PicklistScript

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is the script active?|No|
|_string_|source|Script source code.|No|



## PlainScriptingWriter
### Description
Writer for plain text without special formatting

### Methods

_**close**_

Closes the writer and the associated data source

_**write**_

Appends the content to the content written so far

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|content|Text to be written to the file|Yes|


_**writeLine**_

Appends the content to the content written so far, followed by a line break

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|content|Text to be written to the file|Yes|



## PosLineType

| Value | Description |
| :---- | :---------- |
|CASH_PAYMENT||
|CASH_CHANGE||
|CARD_PAYMENT||
|VOUCHER_PAYMENT||
|CASH_START_BALANCE||
|CASH_FINAL_BALANCE||
|CASH_DEPOSIT||
|CASH_EXPENSE||
|CASH_WITHDRAWAL||


## PosPaymentOperation

| Value | Description |
| :---- | :---------- |
|PAYMENT||
|CANCEL||
|REFUND||


## PosPaymentStatus

| Value | Description |
| :---- | :---------- |
|PENDING||
|PROCESSING||
|SUCCESSFUL||
|CANCELLED||
|REJECTED||


## PossibleUsingType

| Value | Description |
| :---- | :---------- |
|ACCOUNT||
|CRM_DEAL||
|CRM_PROJECT||
|CRM_TASK||


## PriceModifierType

| Value | Description |
| :---- | :---------- |
|DISCOUNT||
|SURCHARGE||


## PriceSelectionCriteria

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|Array<[Long](#long)>|accountIds|Account identifiers.|No|
|Array<[Long](#long)>|articleIds|Article identifiers.|No|
|[ScriptingDate](#scriptingdate)|date|Date.|No|
|_boolean_|noteSpecialOfferPrice|Consider the special offer price?|No|
|[Long](#long)|priceGroupId|Price group.|No|
|[Long](#long)|productGroupId|Product group.|No|
|[ProductPriceQualifier](#productpricequalifier)|qualifier|Qualifier.|No|
|_number_|quantity|Quantity.|No|
|_boolean_|selectOnlyDefaultPrice|Should only the default price be selected?|No|



## Product

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|Array<[ProductArticleRef](#productarticleref)>|articleRefs|All articles belonging to this product.|Yes|
|[ArticleAvailabilityDetermination](#articleavailabilitydetermination)|availabilityDetermination|Options for calculating the availability.|No|
|_boolean_|bundle|Is this a container?|No|
|[ApiObjectReference](#apiobjectreference)|bundleSchemaRef|Product container schema.|Yes|
|[CountryReference](#countryreference)|countryOfOrigin|Country code|No|
|_string_|customsTariffNumber|Customs tariff number.|No|
|[ArticleSerialExpiryDateType](#articleserialexpirydatetype)|expiryDateType|Expiry date type.|No|
|[FabricationSerialNumberLabelingType](#fabricationserialnumberlabelingtype)|fabricationSerialNumberLabelingType|Fabrication serial number labeling type.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|lotOnlyRequiredWhenBookedToSalesStorage|A lot must be assigned when booking into a sales storage (for serial types LOT and BEST_BEFORE).|No|
|[ApiObjectReference](#apiobjectreference)|mainVariantProductRef|Main variant article.|No|
|_number_|minimumRemainingDaysBeforeExpiryDateForGoodsIssued|Minimum remaining shelf life outgoing (days): minimum remaining shelf life in days an article must still have when sold.|No|
|_number_|minimumRemainingDaysBeforeExpiryDateOnGoodsReceipt|Minimum remaining shelf life incoming (days): minimum remaining shelf life in days an article must still have when booked into a sales storage.|No|
|[ApiObjectReference](#apiobjectreference)|regionOfOrigin|Region of origin.|No|
|[ArticleSerialNumberLabelingType](#articleserialnumberlabelingtype)|serialNumberLabelingType|Serial number labeling type.|No|
|[SequencerConfiguration](#sequencerconfiguration)|serialSequencerConfiguration|Own number range for serial numbers.|No|
|[ArticleSerialType](#articleserialtype)|serialType|Serial type.|No|
|[ProductType](#producttype)|type|Product type.|No|
|_boolean_|useSerialSequencerConfiguration|Should an own number range be used for the serial numbers?|No|
|[ApiObjectReference](#apiobjectreference)|variantSchemaRef|Variant schema.|No|
|Array<[VariantValueReference](#variantvaluereference)>|variantValues|Variant values.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|_number_|warrantyInMonths|Warranty in months.|No|



## ProductArticleRef

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|description|Description.|No|
|[Long](#long)|id|Article identifier.|No|
|_string_|name|Label.|No|
|_string_|number|Article number|No|
|[ArticleSerialType](#articleserialtype)|serialType|Serial type.|No|
|[UnitTypeReference](#unittypereference)|unit|named unit of this article (piece, palette, container)|No|



## ProductDiscount

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accessoryMainArticleRef|Main article this discount is valid for.|No|
|[ApiObjectReference](#apiobjectreference)|accountRef|Account the discount is valid for.|No|
|[ApiObjectReference](#apiobjectreference)|articleRef|Product this discount is valid for.|No|
|[CurrencyReference](#currencyreference)|currencyRef|Currency.|No|
|[ApiObjectReference](#apiobjectreference)|customerGroupRef|Customer group.|No|
|[ApiObjectReference](#apiobjectreference)|discountGroupRef|Discount group.|No|
|_number_|fromQuantity|Determines from which quantity this discount is valid.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ApiObjectReference](#apiobjectreference)|manufacturerRef|Manufacturer.|No|
|_string_|modifierName|Discount name.|No|
|[PriceModifierType](#pricemodifiertype)|modifierType|Determines the discount type.|No|
|_number_|modifierValue|Discount value.|No|
|[ValueType](#valuetype)|modifierValueType|Determines the discount value type (fixed or percentage).|No|
|[ApiObjectReference](#apiobjectreference)|priceGroupRef|Price group.|No|
|[ApiObjectReference](#apiobjectreference)|productGroupRef|Product group.|No|
|[ProductPriceQualifier](#productpricequalifier)|qualifier|Determines whether this is a sales or a purchase discount.|Yes|
|[ApiObjectReference](#apiobjectreference)|salesChannelRef|Sales channel.|No|
|_boolean_|specialOfferPrice|Special offer price.|No|
|[ApiObjectReference](#apiobjectreference)|subListingRef|Sub-listing the discount is valid for. It must belong to the article and the sales channel of the discount; the article is mandatory then.|No|
|[ApiObjectReference](#apiobjectreference)|supplierGroupRef|Supplier group.|No|
|[ScriptingDate](#scriptingdate)|validFrom|Valid from.|No|
|[ScriptingDate](#scriptingdate)|validUntil|Valid until.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ProductGroup

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is the product group active?|Yes|
|[EavProductgroup](#eavproductgroup)|custom|Custom field.|No|
|_string_|customsTariffNumber|Customs tariff number.|No|
|_string_|description|product group description|No|
|_string_|externalReference|needed for data migration from third party applications|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|product group name|No|
|[ApiObjectReference](#apiobjectreference)|mainGroupRef|main product group|No|
|_number_|targetTradingMargin|Target trading margin.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ProductMainGroup

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is the main product group active?|Yes|
|[EavProductmaingroup](#eavproductmaingroup)|custom|Custom field.|No|
|_string_|description|Main product group description.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Main product group.|No|
|_number_|targetTradingMargin|Target trading margin.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ProductPrice

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|accessoryMainArticleRef|Main article this price is valid for.|No|
|[ApiObjectReference](#apiobjectreference)|accountRef|Account the price is valid for.|No|
|[ApiObjectReference](#apiobjectreference)|articleRef|Product this price is valid for.|No|
|[CurrencyReference](#currencyreference)|currencyRef|Currency.|No|
|[ApiObjectReference](#apiobjectreference)|customerGroupRef|Customer group.|No|
|_number_|fromQuantity|Determines from which quantity this price is valid.|No|
|_number_|grossPrice|Gross price.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ApiObjectReference](#apiobjectreference)|manufacturerRef|Manufacturer.|No|
|_number_|modifierValue|Surcharge value in the purchase price calculation.|No|
|[ValueType](#valuetype)|modifierValueType|Determines the surcharge type (fixed or percentage) in the purchase price calculation.|No|
|_number_|netPrice|Net price.|No|
|[ArticlePriceBase](#articlepricebase)|priceBase|Price base.|No|
|[ApiObjectReference](#apiobjectreference)|priceGroupRef|Price group.|No|
|[ApiObjectReference](#apiobjectreference)|productGroupRef|Product group.|No|
|[PurchasePriceSource](#purchasepricesource)|purchasePriceSource|Purchase price for the calculation.|No|
|[ProductPriceQualifier](#productpricequalifier)|qualifier|Determines whether this is a sales or a purchase price.|Yes|
|[ApiObjectReference](#apiobjectreference)|salesChannelRef|Sales channel.|No|
|_boolean_|specialOfferPrice|Special offer price.|No|
|[ApiObjectReference](#apiobjectreference)|subListingRef|Sub-listing the price is valid for. It must belong to the article and the sales channel of the price.|No|
|[ApiObjectReference](#apiobjectreference)|supplierGroupRef|Supplier group.|No|
|[TaxRate](#taxrate)|usedTaxRate|VAT used for converting between net and gross.|Yes|
|[ScriptingDate](#scriptingdate)|validFrom|Valid from.|No|
|[ScriptingDate](#scriptingdate)|validUntil|Valid until.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ProductPriceOrigin

| Value | Description |
| :---- | :---------- |
|USER_DEFINED||
|PRODUCT||
|PREDECESSOR_DOCUMENT||
|PICKLIST||
|PACKING_STATION||
|E_INVOICE||


## ProductPriceQualifier

| Value | Description |
| :---- | :---------- |
|SALES||
|PURCHASE||


## ProductType

| Value | Description |
| :---- | :---------- |
|WITH_STOCK||
|WITHOUT_STOCK||
|SERVICE_ARTICLE||
|SERVICE_CONTINGENT||
|ASSEMBLY_GROUP||
|JUMBO||
|SHIPPING_COSTS||
|VARIANT_MAIN_ARTICLE||


## PublishingPolicy

| Value | Description |
| :---- | :---------- |
|AUTOMATIC||
|MANUAL||


## PurchasePriceSource

| Value | Description |
| :---- | :---------- |
|NONE||
|AVERAGE||
|MOST_RECENT||


## RecommendedRetailPrice

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|articleRef|Reference to the article.|No|
|[CountryReference](#countryreference)|countryCode|Country (ISO Alpha-2).|No|
|[CurrencyReference](#currencyreference)|currencyCode|Currency (ISO Alpha-3).|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_number_|value|Price.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## RegulationCode

| Value | Description |
| :---- | :---------- |
|FR||
|LQ||
|EQ||
|LR||


## RegulationSet

| Value | Description |
| :---- | :---------- |
|ADR||
|IATA||


## RequestDocument

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|accountId|account-id to create a new Document|No|
|Array<[AssemblyComponentReturnLine](#assemblycomponentreturnline)>|assemblyComponentReturnsToAddOnTransfer|For internal use only: new lines for individually returned assembly components.|No|
|[BillingType](#billingtype)|billingType|billing type|No|
|[CalculationMode](#calculationmode)|calculationMode|calculation mode|No|
|[ApiCreatableReference](#apicreatablereference)|cancellationReasonRef|Reason for the cancellation when creating a cash journal cancellation document.|No|
|[Long](#long)|cashDrawerId|Cash drawer identifier (for POS).|No|
|[DocumentContractDetail](#documentcontractdetail)|contractDetail|Contract details.|No|
|[Long](#long)|currencyId|For internal use: the Document currency.|No|
|[EavDocument](#eavdocument)|custom|Schema custom fields.|No|
|[Long](#long)|defaultStorageId|For internal use: the Documents default Storage|No|
|_boolean_|deliveryApproved|Delivery approval of the document. If set, it overrides the delivery approval determined by the system.|No|
|[Long](#long)|deliveryMethodId|For internal use: the Document delivery method.|No|
|[Long](#long)|deliveryTermId|For internal use: the Document delivery term.|No|
|_number_|depositPaymentAmount|Deposit amount.|No|
|[ScriptingDate](#scriptingdate)|documentDate|Document date.|No|
|_string_|externalId|reference to the corresponding document in an external system|No|
|_string_|externalNumber|External document number.|No|
|_string_|externalPaymentReference|Payment reference from an external system, e.g. the transaction id of the payment provider.|No|
|[Long](#long)|incomingGoodsPickTrolleyId|Pick trolley identifier for the incoming goods (when incomingGoodsStorageBinId is null).|No|
|[Long](#long)|incomingGoodsStorageBinId|Storage bin identifier for the incoming goods (when incomingGoodsPickTrolleyId is null).|No|
|Array<[RequestDocumentLine](#requestdocumentline)>|lines|Document lines.|No|
|[Long](#long)|locationId|location-id to create a new Document|No|
|[Long](#long)|paymentMethodId|For internal use: the Document payment method.|No|
|[Long](#long)|paymentTermId|For internal use: the Document payment term.|No|
|[Long](#long)|performanceCountryId|For internal use: the Document performance country.|No|
|[ScriptingDate](#scriptingdate)|performanceDate|Performance date.|No|
|[DocumentPosDetail](#documentposdetail)|posDetail|Receipt details.|No|
|Array<[DocumentPosPayment](#documentpospayment)>|posPayments|One or more POS payments.|No|
|[Long](#long)|posRegisterId|POS register identifier (for POS).|No|
|Array<[RequestDocumentPriceModifier](#requestdocumentpricemodifier)>|priceModifiers|Document discounts.|No|
|_boolean_|processedByPicklistProcessing|Is this document processed by the picklist processing?|No|
|[Long](#long)|salesChannelId|sales-channel-id to create a new Document|No|
|[Long](#long)|supplierAccountId|Default supplier when transferring from an order to supplier orders.|No|
|[DocumentType](#documenttype)|targetDocumentType|target document type for document copy|No|
|Array<[DocumentText](#documenttext)>|texts|Document header and footer texts.|No|



## RequestDocumentLine

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleId|Article identifier of this line (optional).|No|
|Array<[RequestDocumentLineBooking](#requestdocumentlinebooking)>|bookings|Bookings for this document line.|No|
|[DocumentCommissionOrigin](#documentcommissionorigin)|commissionOrigin|Document line commission origin.|No|
|Array<[RequestDocumentLineCommission](#requestdocumentlinecommission)>|commissions|Commissions for this document line.|No|
|[DocumentContractDetail](#documentcontractdetail)|contractDetail|Document line contract details.|No|
|[EavDocumentline](#eavdocumentline)|custom|For internal use: the custom fields.|No|
|_string_|description|Article description.|No|
|_boolean_|disassemblyOnGoodsArrival|Whether the fabrication article is disassembled into its components on goods arrival (optional, overrides the value of the source line).|No|
|_number_|disassemblyQuantity|Quantity of the fabrication article that is disassembled into its components on goods arrival (optional, overrides the value of the source line; empty means the whole line quantity).|No|
|_boolean_|doLabelPrint|Trigger the label printing for this line.|No|
|[DropShippingPolicy](#dropshippingpolicy)|dropShippingPolicy|Is this drop shipping?|No|
|_string_|externalArticleNumber|For internal use: the external article number.|No|
|_string_|externalId|Reference to the corresponding line in an external system.|No|
|_string_|externalLineNumber|For internal use: the line number in the business partner's document.|No|
|[RequestDocumentLineFabricationDetail](#requestdocumentlinefabricationdetail)|fabricationDetail|Fabrication document details.|No|
|[DocumentFinanceBooking](#documentfinancebooking)|financeBooking|Finance details.|No|
|_boolean_|ignoreSourceLineStorage|Shall the storage of the source line be ignored?|No|
|[Long](#long)|incomingGoodsPickTrolleyId|Pick trolley identifier for the incoming goods (when `incomingGoodsStorageBinId` is null).|No|
|[Long](#long)|incomingGoodsStorageBinId|Storage bin identifier for the incoming goods (when `incomingGoodsPickTrolleyId` is null).|No|
|[Long](#long)|lineId|Document line identifier in the current document.|No|
|[DocumentLineType](#documentlinetype)|lineType|Line type.|No|
|_number_|mainArticleLinePosition||No|
|_boolean_|markCompleted|Should the source line be marked as completed after a successful processing?|No|
|_string_|name|Article name.|No|
|[Long](#long)|onGoodsArrivalConvertIntoBundleArticleId|Bundle article the received goods of this line are converted into (optional).|No|
|[ScriptingDate](#scriptingdate)|performanceDate|Performance date.|No|
|[DocumentLinePosDetail](#documentlineposdetail)|posDetail|Document line receipt details.|No|
|_number_|positionOfArticleLine|Article position number.|No|
|Array<[RequestDocumentPriceModifier](#requestdocumentpricemodifier)>|priceModifiers|Price modifiers for this line (optional).|No|
|[ProductPriceOrigin](#productpriceorigin)|priceOrigin|Price origin.|No|
|_number_|productPrice|Article price of this line (optional).|No|
|_number_|quantity|Quantity to process in this transaction.|No|
|[Long](#long)|refLineId|Referenced document line identifier (optional).|No|
|[DocumentLineReturnDetail](#documentlinereturndetail)|returnDetail|Document line return details.|No|
|_string_|settledOpenItemComment|Note on the open item line - transferred into the open item comment on closing.|No|
|[Long](#long)|settledOpenItemId|Identifier of the open item to settle (only for OPEN_ITEM_SETTLEMENT).|No|
|[RequestDocumentLineShippingCostDetail](#requestdocumentlineshippingcostdetail)|shippingCostDetail|Shipping costs with conditions.|No|
|[Long](#long)|sourceLineId|Source document line identifier.|No|
|[Long](#long)|storageId|Storage identifier (optional).|No|
|[Long](#long)|supplierAccountId|Required for converting a customer order / offer into a supplier order / offer.|No|
|_boolean_|taxLiabilityReversed|For internal use: the tax liability is reversed (reverse charge).|No|
|_number_|taxPercent|For internal use: the tax rate in percent.|No|
|Array<[RequestDocumentText](#requestdocumenttext)>|texts|Texts for this line (optional).|No|
|_number_|totalLinePrice|Total line price (optional).|No|
|_string_|voucherCode|Scanned code of the preprinted voucher card (VOUCHER_SALE of a voucher type with scanned codes only)|No|
|[Long](#long)|voucherId|The affected voucher: for VOUCHER_REDEMPTION the one to redeem, for VOUCHER_SALE on return, credit note or cancellation the returned one|No|
|[Long](#long)|voucherTypeId|Voucher type of the sales line (VOUCHER_SALE only)|No|



## RequestDocumentLineBooking

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|quantity|Booked quantity.|No|
|[Long](#long)|serialNumberId|Identifier of a serial number to book, if any.|No|
|[Long](#long)|sourceComponentId|Booked source DocumentLineComponent identifier.|No|
|[Long](#long)|storageBinId|Identifier of the storage bin booked to.|No|



## RequestDocumentLineCommission

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|comment|Comment.|No|
|[CommissionBasis](#commissionbasis)|commissionBasis|Basis of a percentage commission: net line value after or before the document discount|No|
|_string_|description|Description.|No|
|[DocumentCommissionOrigin](#documentcommissionorigin)|origin|Origin.|No|
|[Account](#account)|salesAgentAccountRef|Sales agent.|No|
|_number_|value|Commission percentage or value.|No|
|[ValueType](#valuetype)|valueType|Commission type.|No|



## RequestDocumentLineFabricationDetail

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|Array<[FabricationSerialNumber](#fabricationserialnumber)>|fabricationSerialNumbers|Fill this only when the serial numbers are to be determined manually before the fabrication starts.|No|



## RequestDocumentLineShippingCostDetail

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|freeShipping|No shipping costs (free shipping).|No|
|_boolean_|manualCosts|Were the shipping costs entered manually?|No|
|_number_|purchasePrice|Purchase price in base currency.|No|



## RequestDocumentPriceModifier

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|modifierName|modifierName of this line|No|
|[PriceModifierType](#pricemodifiertype)|modifierType|type of this price modifier (discount/surcharge)|No|
|_number_|modifierValue|modifierValue of this line|No|
|[DocumentPriceModifier$PriceModifierSourceType](#documentpricemodifierpricemodifiersourcetype)|sourceType|Source of price modifier|No|
|[ValueType](#valuetype)|valueType|value-type of modifier of this line|No|



## RequestDocumentText

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|content|text content|No|
|_boolean_|notTransferableIntoFurtherDocuments|The text stays in the document it was inserted or resolved in, but is not transferred into any further successor document.|No|
|[TextPosition](#textposition)|textPosition|header or footer text|No|
|_boolean_|transferableIntoSubsequentDocuments|Does this text remain after transfer into a subsequent document? If not set, it does not.|No|



## ReturnCategory

| Value | Description |
| :---- | :---------- |
|MONETARY_COMPENSATION_ITEM_STAYS_WITH_CUSTOMER||
|MONETARY_COMPENSATION_ITEM_GETS_SEND_BACK||
|GOODS_EXCHANGE_ITEM_STAYS_WITH_CUSTOMER||
|GOODS_EXCHANGE_ITEM_GETS_SEND_BACK||
|UNDECIDED||


## RevenueCalculation

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|productPurchasePrice|Purchase price.|Yes|
|_number_|revenue|Contribution margin (absolute).|Yes|
|_number_|revenueInPercent|Contribution margin (percent).|Yes|
|_number_|salesValue|Net revenue.|Yes|



## SalesAgent

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|accountingNumber|accounting number|No|
|_boolean_|active|active true/false|Yes|
|[AccountBillingType](#accountbillingtype)|billingType|billing type|No|
|[SalesAgentCommissionType](#salesagentcommissiontype)|commissionType|commission type of sales agent|No|
|_boolean_|considerValueDate|Only for commission type invoice: the commission of an invoice is settled in the month of its value date, without value date in the month of its document date|No|
|_string_|currencyCode|currency code  IsoAlpha3|No|
|[EavSalesagent](#eavsalesagent)|custom|Custom fields.|No|
|[ApiObjectReference](#apiobjectreference)|deliveryMethodRef|reference to the delivery method|No|
|[ApiObjectReference](#apiobjectreference)|deliveryTermRef|reference to the delivery term|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|note|Note.|No|
|_string_|number|number of sales agent|No|
|[ApiObjectReference](#apiobjectreference)|paymentMethodRef|reference to the payment method|No|
|[ApiObjectReference](#apiobjectreference)|paymentTermRef|reference to the payment term|No|
|_string_|performanceCountryCode|country code performance country IsoAlpha3|No|
|[CommissionSettlementVariant](#commissionsettlementvariant)|settlementVariant|Document created by the commission run: settlement with open item or statement without open item, the sales agent then issues the invoice|No|
|[ApiObjectReference](#apiobjectreference)|taxRateRef|reference to the tax rate|No|
|_boolean_|taxable|is sales agent taxable|No|
|[ApiObjectReference](#apiobjectreference)|userRef|reference to the assigned user|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## SalesAgentCommissionType

| Value | Description |
| :---- | :---------- |
|INVOICE||
|ORDER||
|PAYMENT||


## Scenario

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|description|Scenario description.|No|
|Array<[ScenarioDimension](#scenariodimension)>|dimDefinitions|Dimension definition.|No|
|Array<[ScenarioFactDef](#scenariofactdef)>|factDefinitions|Fact and data definition.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|_string_|identifier|Scenario identifier.|Yes|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Scenario description.|No|
|[Scenario$ScenarioSource](#scenarioscenariosource)|sourceType|Data source the scenario distributes|No|
|[ScriptingDate](#scriptingdate)|startDate|Start date for the calculation (optional).|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## Scenario$ScenarioSource

| Value | Description |
| :---- | :---------- |
|SALES_LINE||
|CONTRACT_MRR_FORECAST||
|CONTRACT_BILLING||
|CONTRACT_MRR_WITH_ACTUALS||


## ScenarioActualValue

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|dimValueRef|Reference to a scenario dimension value.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[Long](#long)|referenceId|Reference to the LookupReference.|No|
|[ApiObjectReference](#apiobjectreference)|scenarioDimRef|Reference to a ScenarioDimDef.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|
|_number_|weight|Weighting.|No|



## ScenarioDimension

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|Array<[ScenarioDimensionValue](#scenariodimensionvalue)>|definedValues|Distribution key values.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|key|Distribution key - key or group.|No|
|_boolean_|multiSelect|Can several keys be used in the distribution?|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ScenarioDimensionValue

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is the value still active and selectable?|No|
|_boolean_|fallback|Is this the fallback value?|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Value.|No|
|[Long](#long)|sortOrder|Sort order.|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ScenarioFactDef

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ScenarioFactDef$FactType](#scenariofactdeffacttype)|attributeType|Attribute type.|No|
|_string_|factAttribute|Attribute name.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ScenarioFactDef$FactType

| Value | Description |
| :---- | :---------- |
|DATE_DIM_FACT||
|LOOKUP_FACT||
|DISTRIBUTE_FACT||
|DATA_FACT||


## ScriptOutputRequest
### Description
Output request

### Methods

_**arg**_

Sets a free placeholder parameter, usable in the template as [(${arg$.<key>})]

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|key|Name of the placeholder|Yes|
|_object_|value|Value of the placeholder|No|


_**attachDocument**_

Adds a DMS document (by ID) as a mail attachment

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|shelfDocumentId|ID of the DMS document|Yes|


_**exportFilename**_

Sets the export file name

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|exportFilename||No|


_**groupIdentifier**_

Sets the report group identifier

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|groupIdentifier||No|


_**mailRecipient**_

Adds an email address and alias to the output

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|emailAddress|Sets the email address|Yes|
|_string_|alias|Sets the alias|No|


_**mailRecipient**_

adds an email address with alias and delivery type (TO, CC, BCC) to the output

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|emailAddress|the email address|Yes|
|_string_|alias|the alias|No|
|[OutputQueueRecipientEmbedded$DeliveryType](#outputqueuerecipientembeddeddeliverytype)|deliveryType|the delivery type: TO, CC or BCC|Yes|


_**outputDmsOnly**_

Sets the output type to DMS storage only

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

_**outputFileExport**_

Sets the output type to file export

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

_**outputMail**_

Sets the output type to mail

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

_**outputPrint**_

Sets the output type to printing

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

_**outputType**_

Sets the output type

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|outputType||No|


_**outputUserMessage**_

Sets the output type to user message

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

_**setUserId**_

Sets the user ID

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|userId||No|


_**userRecipient**_

Adds an user recipient to the output

_Return type:_ [ScriptOutputRequest](#scriptoutputrequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|userId|Sets the user id|Yes|
|_string_|emailAddress|Sets the email address|No|
|_string_|alias|Sets the alias|No|



## ScriptingDate
### Description
Data type for date values

### Methods

_**atStartOfDay**_

Creates a date-time value at the start of the day based on this date value

_Return type:_ [ScriptingDateTime](#scriptingdatetime)

_**atTime**_

Creates a date-time value based on this date value

_Return type:_ [ScriptingDateTime](#scriptingdatetime)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_number_|hour||Yes|
|_number_|minute||Yes|
|_number_|second||Yes|


_**getDayOfMonth**_

Returns the day of the month (1-31) of the date value

_Return type:_ _number_

_**getDayOfWeek**_

Returns the day of the week (1-7 = Mon-Sun) of the date value

_Return type:_ _number_

_**getDayOfYear**_

Returns the day of the year (1-365/366) of the date value

_Return type:_ _number_

_**getMonthValue**_

Returns the month (1-12) of the date value

_Return type:_ _number_

_**getYear**_

Returns the year of the date value

_Return type:_ _number_

_**isAfter**_

Is this date value after the other date value?

_Return type:_ _boolean_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScriptingDate](#scriptingdate)|other|The other date value|Yes|


_**isBefore**_

Is this date value before the other date value?

_Return type:_ _boolean_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScriptingDate](#scriptingdate)|other|The other date value|Yes|


_**isEqual**_

Is this date value equal to the other date value?

_Return type:_ _boolean_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScriptingDate](#scriptingdate)|other|The other date value|Yes|


_**isLeapYear**_

Is the date in a leap year?

_Return type:_ _boolean_

_**lengthOfMonth**_

Number of days in the month of the date value

_Return type:_ _number_

_**lengthOfYear**_

Number of days in the year of the date value

_Return type:_ _number_

_**minusDays**_

New date value based on this date value with the given days subtracted

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|days||Yes|


_**minusMonths**_

New date value based on this date value with the given months subtracted

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|months||Yes|


_**minusWeeks**_

New date value based on this date value with the given weeks subtracted

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|weeks||Yes|


_**minusYears**_

New date value based on this date value with the given years subtracted

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|years||Yes|


_**plusDays**_

New date value based on this date value with the given days added

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|days||Yes|


_**plusMonths**_

New date value based on this date value with the given months added

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|months||Yes|


_**plusWeeks**_

New date value based on this date value with the given weeks added

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|weeks||Yes|


_**plusYears**_

New date value based on this date value with the given years added

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|years||Yes|


_**withDayOfMonth**_

New date value based on this date value with the day of the month (1-31) replaced

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_number_|dayOfMonth||Yes|


_**withDayOfYear**_

New date value based on this date value with the day of the year (1-365/366) replaced

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_number_|dayOfYear||Yes|


_**withMonth**_

New date value based on this date value with the month (1-12) replaced

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_number_|month||Yes|


_**withYear**_

New date value based on this date value with the year replaced

_Return type:_ [ScriptingDate](#scriptingdate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_number_|year||Yes|



## ScriptingDateTime
### Description
Data type for date-time values

### Methods

_**getDayOfMonth**_

Returns the day of the month (1-31) of the date-time value

_Return type:_ _number_

_**getDayOfWeek**_

Returns the day of the week (1-7 = Mon-Sun) of the date-time value

_Return type:_ _number_

_**getDayOfYear**_

Returns the day of the year (1-365/366) of the date-time value

_Return type:_ _number_

_**getHour**_

Returns the hour (0-23) of this date-time value

_Return type:_ _number_

_**getMinute**_

Returns the minute (0-59) of this date-time value

_Return type:_ _number_

_**getMonthValue**_

Returns the month (1-12) of the date-time value

_Return type:_ _number_

_**getSecond**_

Returns the second (0-59) of this date-time value

_Return type:_ _number_

_**getYear**_

Returns the year of the date-time value

_Return type:_ _number_

_**isAfter**_

Is this date-time value after the other date-time value?

_Return type:_ _boolean_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScriptingDateTime](#scriptingdatetime)|other|The other date-time value|Yes|


_**isBefore**_

Is this date-time value before the other date-time value?

_Return type:_ _boolean_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScriptingDateTime](#scriptingdatetime)|other|The other date-time value|Yes|


_**isEqual**_

Is this date-time value equal to the other date-time value?

_Return type:_ _boolean_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScriptingDateTime](#scriptingdatetime)|other|The other date-time value|Yes|


_**minusHours**_

New date-time value based on this value with the given hours subtracted

_Return type:_ [ScriptingDateTime](#scriptingdatetime)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|hours||Yes|


_**minusMinutes**_

New date-time value based on this value with the given minutes subtracted

_Return type:_ [ScriptingDateTime](#scriptingdatetime)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|minutes||Yes|


_**minusSeconds**_

New date-time value based on this value with the given seconds subtracted

_Return type:_ [ScriptingDateTime](#scriptingdatetime)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|seconds||Yes|


_**plusHours**_

New date-time value based on this value with the given hours added

_Return type:_ [ScriptingDateTime](#scriptingdatetime)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|hours||Yes|


_**plusMinutes**_

New date-time value based on this value with the given minutes added

_Return type:_ [ScriptingDateTime](#scriptingdatetime)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|minutes||Yes|


_**plusSeconds**_

New date-time value based on this value with the given seconds added

_Return type:_ [ScriptingDateTime](#scriptingdatetime)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](#long)|seconds||Yes|


_**toDate**_

Returns only the date value of this date-time value

_Return type:_ [ScriptingDate](#scriptingdate)

_**withHour**_

New date-time value based on this value with the hour (0-23) replaced

_Return type:_ [ScriptingDateTime](#scriptingdatetime)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_number_|hour||Yes|


_**withMinute**_

New date-time value based on this value with the minute (0-59) replaced

_Return type:_ [ScriptingDateTime](#scriptingdatetime)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_number_|minute||Yes|


_**withSecond**_

New date-time value based on this value with the second (0-59) replaced

_Return type:_ [ScriptingDateTime](#scriptingdatetime)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_number_|second||Yes|



## ScriptingOutputStream


## ScriptingReferenceable
### Description
Reference info.

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|id|Reference id.|Yes|
|_string_|label|Reference label.|Yes|
|_string_|refKey|Reference key.|Yes|



## ScriptingXmlWriter
### Description
For easily writing data in XML format

### Methods

_**close**_

Closes the writer and the associated data source

_**closeAllOpenElements**_

Ends the XML document (closes any elements that are still open)

_**closeElement**_

Closes the current element

_**openElement**_

Opens an element

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|name|Element name|Yes|


_**writeAttribute**_

Writes an attribute to the current element

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|name|Attribute name|Yes|
|_string_|value|Attribute value|Yes|


_**writeCData**_

Writes a CDATA block

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|data|CDATA content|Yes|


_**writeCharacters**_

Writes a character string (e.g. within an XML tag)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|data|Character string|Yes|


_**writeComment**_

Writes an XML comment

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|comment|Comment text|Yes|


_**writeEmptyElement**_

Writes an empty (self-closing) element

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|name|Element name|Yes|


_**writeProlog**_

Writes the XML prolog (<?xml ...?>)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|encoding|Encoding, e.g. UTF-8|Yes|
|_string_|version|XML version, e.g. 1.0|Yes|



## SecureHttpClient
### Description
HTTP client for scripting

### Methods

_**createGetRequest**_

Creates a GET request

_Return type:_ [SecureHttpRequest](#securehttprequest)

_**createPostRequest**_

Creates a POST request

_Return type:_ [SecureHttpRequest](#securehttprequest)

_**createPutRequest**_

Creates a PUT request

_Return type:_ [SecureHttpRequest](#securehttprequest)


## SecureHttpRequest
### Description
HTTP request created by the SecureHttpClient

### Methods

_**body**_

Sets the body for the request

_Return type:_ [SecureHttpRequest](#securehttprequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|body|Request body|Yes|


_**contentType**_

Sets the content type for the request

_Return type:_ [SecureHttpRequest](#securehttprequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|contentType|Content-Type|Yes|


_**execute**_

Executes the request

_Return type:_ [SecureHttpResponse](#securehttpresponse)

_**header**_

Sets a header for the request, replacing existing values of the same header. At least one value is required; for a header with an empty value, pass an empty string.

_Return type:_ [SecureHttpRequest](#securehttprequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|name|Name of the header|Yes|
|_Array<string>_|value|Values of the header, at least one|Yes|


_**timeoutInSeconds**_

Sets the timeout in seconds for the request

_Return type:_ [SecureHttpRequest](#securehttprequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_number_|timeoutInSeconds|Timeout in seconds|Yes|


_**uri**_

Sets the URI for the request

_Return type:_ [SecureHttpRequest](#securehttprequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|uri|URI|Yes|


_**uriParameter**_

Adds a URI parameter to the request

_Return type:_ [SecureHttpRequest](#securehttprequest)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|name|Name of the parameter|Yes|
|_object_|value|Value of the parameter|No|



## SecureHttpResponse
### Description
Response to a request of the SecureHttpClient

### Methods

_**getBody**_

Returns the body of the response

_Return type:_ _string_

_**getBodyAsBytes**_

Returns the body of the response as a byte array

_Return type:_ _Array<number>_

_**getContentType**_

Returns the content type of the response body

_Return type:_ _string_

_**getHeaderValue**_

Returns the value of a header

_Return type:_ _string_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|name|Name of a header|Yes|


_**getHeaderValueAsList**_

Returns the values of a header as a list

_Return type:_ _Array<string>_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|name|Name of a header|Yes|


_**getHeaders**_

Returns the headers of the response as a name-value list

_Return type:_ _Array<string>_

_**getHttpStatus**_

HTTP status code of the response

_Return type:_ _number_

_**hasHeader**_

Checks whether a header is present

_Return type:_ _boolean_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|name|Name of a header|Yes|



## SequenceAssignmentMode

| Value | Description |
| :---- | :---------- |
|MANUAL||
|AUTOMATIC||
|SEMI_AUTOMATIC||
|FREE||


## SequenceType

| Value | Description |
| :---- | :---------- |
|NON_POOLED_SEQUENCES||
|POOLED_SEQUENCES||
|PREFETCHED_SEQUENCES||


## SequencerConfiguration

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is the sequencer active?|No|
|[ApiObjectReference](#apiobjectreference)|alternativeConfiguration|Alternative configuration used to generate sequences instead of this configuration|No|
|[SequencerConfigurationDetail](#sequencerconfigurationdetail)|configurationDetail|Contains details about the sequencer configuration|No|
|_string_|configurationGroup|Group of the sequencer configuration (e.g. Document, Account, ...)|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|key|Unique key to identify the sequencer configuration|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## SequencerConfigurationDetail

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[SequenceAssignmentMode](#sequenceassignmentmode)|assignmentMode|Assignment procedure.|No|
|_string_|expression|Prefix expression.|No|
|[Long](#long)|initialValue|Initial value.|No|
|_number_|length|Length.|No|
|_boolean_|numberUnique|Uniqueness check.|No|
|_string_|padChar|Padding character.|No|
|_string_|postExpression|Postfix expression.|No|
|[SequenceType](#sequencetype)|type|Sequence type.|No|



## SerialNumberWithQuantityApi

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|quantity|Quantity.|No|
|[ArticleSerialNumber](#articleserialnumber)|serialNumber|Serial number.|No|



## ShelfCommonMapper


## ShelfDocument

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|alias|Alias|No|
|[EavShelfdocument](#eavshelfdocument)|custom|Custom data.|No|
|[ShelfDocumentDeletionState](#shelfdocumentdeletionstate)|deletionState|Deletion status.|Yes|
|_string_|description|description of this document|No|
|[ScriptingDate](#scriptingdate)|entryDate|Date of this Entry/Document|No|
|[UUID](#uuid)|externalId|External identifier.|Yes|
|[ShelfFile](#shelffile)|file|file data|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|note|Note.|No|
|[ScriptingDate](#scriptingdate)|plannedRemovalDate|Automatic deletion from.|Yes|
|Array<[ShelfShare](#shelfshare)>|shares|Share information.|Yes|
|[ShelfDocumentState](#shelfdocumentstate)|state|Status.|Yes|
|Array<[TagDto](#tagdto)>|tags|List of tags|No|
|Array<[ShelfTranslatableText](#shelftranslatabletext)>|translatableTexts|Multilingual labels.|No|
|[ShelfDocumentType](#shelfdocumenttype)|type|Document type.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ShelfDocumentAttribution

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_boolean_|mainAttribution|Main DMS resource link.|Yes|
|_boolean_|publish|Should the document be published?|No|
|_string_|purpose|Relation type or purpose.|No|
|[Long](#long)|refId|id of the referenced object|No|
|_string_|refType|type of the referenced object|No|
|[Long](#long)|shelfResourceId|Linked DMS resource identifier.|No|
|_Array<string>_|transformationKeys|Available image transformations.|Yes|
|_string_|uiComment|Field managed by the UI.|No|
|_boolean_|uiFavorite|Field managed by the UI.|No|
|_number_|uiSort|Field managed by the UI.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ShelfDocumentDeletionState

| Value | Description |
| :---- | :---------- |
|NOT_YET||
|PREPARE_DELETE||
|FILE_DELETED||
|MANUALLY_RETAIN||


## ShelfDocumentState

| Value | Description |
| :---- | :---------- |
|DRAFT||
|FILE_ATTACHED||
|MISSING||


## ShelfDocumentType

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|accessLevelDelete|access level for deleting|No|
|_number_|accessLevelRead|Access level for reading.|No|
|_number_|accessLevelWrite|access level for writing|No|
|_boolean_|active|Is the document type active?|No|
|_boolean_|allowManualDeletionBeforeRemovalDate|Can documents of this type be marked for deletion manually before the removal date?|No|
|_number_|duration|duration of storage in years, corresponds to the year offset of removalDateCalculation|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|key|unique key of type|Yes|
|_string_|label|label of type|No|
|_string_|removalDateCalculation|relative date expression to calculate the removal date based on the entry date, e.g. rd{1.1.+9} for 9 years from January 1st of the entry year. null if no automatic removals should be done.|No|
|_number_|revisionStorageRule|storage rule for revisions|No|
|_boolean_|systemPresetting|system presetting|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ShelfFile

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|contentType|detected content type|Yes|
|[Long](#long)|fileSize|fileSize|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|Array<[ShelfFileMetaData](#shelffilemetadata)>|metaDataEntries|meta data|Yes|
|_string_|publicFileExtension|file-extension of this entry|Yes|
|_string_|publicFileName|file-name (without extension) of this entry|Yes|
|_number_|revisionNumber|revision number of this file|Yes|
|_string_|storageHandle|current reference of this file in our storage |Yes|
|Array<[SubFileInfo](#subfileinfo)>|subFiles|subFiles for this file|Yes|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ShelfFileMetaData

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|metaKey|Metadata key.|No|
|_string_|metaValue|Metadata value.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ShelfFileUploadSession


## ShelfShare

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[UUID](#uuid)|appId|App identifier.|No|
|[ShelfShareAvailability](#shelfshareavailability)|availability|Availability.|No|
|[EavShelfshare](#eavshelfshare)|custom|Custom fields.|No|
|_string_|eTag|Revision hash.|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ScriptingDate](#scriptingdate)|publicUrlCreatedAt|When the public resource was created.|Yes|
|[Long](#long)|publicUrlDurationInMinutes|For how many minutes this resource path stays accessible (null means unlimited).|No|
|_string_|publicUrlPath|URL path segment that gives public access to this resource.|Yes|
|[ShelfSharePublishState](#shelfsharepublishstate)|publishState|Publication status.|No|
|_number_|revision|Revision|Yes|
|_string_|sharedByExternalRef|External reference to this share.|No|
|_number_|timesUsed|Number of uses.|Yes|
|Array<[ShelfTranslatableText](#shelftranslatabletext)>|translatableTexts|Multilingual labels.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## ShelfShareAvailability

| Value | Description |
| :---- | :---------- |
|UNLIMITED||
|ONE_TIME_USE||


## ShelfSharePublishState

| Value | Description |
| :---- | :---------- |
|SYNCED||
|PENDING||
|DRAFT||


## ShelfTranslatableText

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|alternativeText|Alternative text.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|languageCode|Language.|No|
|_string_|metaTitle|Meta title.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## Stock

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_number_|amount|Stock.|No|
|[Long](#long)|articleId|Article.|No|
|[ArticleSerialNumber](#articleserialnumber)|serialNumber|Serial number.|No|
|_string_|storageBinDisplayName|Storage bin display name.|Yes|
|[Long](#long)|storageBinId|Storage bin.|No|



## StockJournalFactor

| Value | Description |
| :---- | :---------- |
|NONE||
|INCREMENT||
|DECREMENT||


## StockMovementManualApi

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleId|Article.|No|
|[ScriptingDate](#scriptingdate)|expiryDate|Expiry date.|No|
|[StockJournalFactor](#stockjournalfactor)|factor|Receipt or issue.|No|
|_boolean_|ignoreExpiryDateOnStockBooking|Ignore expiry date on stock booking|No|
|_string_|note|Note.|No|
|_number_|priceUnit|Price unit the purchase price refers to.|No|
|_number_|purchasePrice|Purchase price per price unit (see priceUnit); only relevant for receipts.|No|
|_number_|quantity|Quantity.|No|
|_string_|serialNumber1|Serial number 1 to book.|No|
|_string_|serialNumber2|Serial number 2 to book.|No|
|_string_|serialNumberNote|Note on the serial number.|No|
|[Long](#long)|storageBinId|Storage bin.|No|
|[Long](#long)|storageId|Storage.|No|
|_string_|storageLocation|Storage location (only relevant for receipts).|No|



## StockTransferApi

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|articleId|Article.|No|
|[ScriptingDate](#scriptingdate)|bookDate|Booking date.|No|
|_boolean_|ignoreExpiryDateOnStockBooking|Ignore expiry date on stock booking|No|
|_string_|note|Note.|No|
|[Long](#long)|picklistLineComponentId|Picklist line component, if the booking takes place for it.|No|
|_number_|quantity|Quantity.|No|
|[Long](#long)|serialNumberId|Serial number.|No|
|[Long](#long)|sourceStorageBinId|Source storage bin.|No|
|[Long](#long)|sourceStorageId|Source storage.|No|
|[Long](#long)|targetStorageBinId|Target storage bin.|No|
|[Long](#long)|targetStorageId|Target storage.|No|



## StockTransferResult

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[ApiObjectReference](#apiobjectreference)|article|Transferred article.|No|
|[ApiObjectReference](#apiobjectreference)|serialNumber|Transferred serial number.|No|
|_number_|sourceNewStock|New stock of the source storage bin.|No|
|_number_|sourceOldStock|Previous stock of the source storage bin.|No|
|[ApiObjectReference](#apiobjectreference)|sourceStorage|Source storage.|No|
|[ApiObjectReference](#apiobjectreference)|sourceStorageBin|Source storage bin.|No|
|_number_|targetNewStock|New stock of the target storage bin.|No|
|_number_|targetOldStock|Previous stock of the target storage bin.|No|
|[ApiObjectReference](#apiobjectreference)|targetStorage|Target storage.|No|
|[ApiObjectReference](#apiobjectreference)|targetStorageBin|Target storage bin.|No|



## StorageBinRef

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|color|Display color.|No|
|_string_|displayName|Display name.|No|
|[Long](#long)|id|Unique identifier.|No|
|_number_|routePosition|Route position.|No|
|[ApiObjectReference](#apiobjectreference)|storageRef|Reference to the storage.|No|



## StringCollectorOutputStream
### Description
Stores the written data as a string

### Methods

_**getContent**_

Returns the content collected so far

_Return type:_ _string_


## SubFileInfo

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|contentType|Content type.|No|
|_string_|fullPath|Full-Path|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ScriptingDateTime](#scriptingdatetime)|modifiedAt|file last modified|No|
|_string_|name|fileName|No|
|_string_|parentPath|Parent-Path|No|
|[ApiObjectReference](#apiobjectreference)|shelfFile|Associated FileEntity.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## Supplier

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|accountingNumber|finance account-number of supplier|No|
|_boolean_|active|active true/false|Yes|
|[AccountBillingType](#accountbillingtype)|billingType|Billing type, net or gross.|No|
|_boolean_|createCustomerDeliveryWhenDropShipping|Creation of an outgoing delivery document for a drop shipping supplier order.|No|
|_string_|currencyCode|currency code  IsoAlpha3|No|
|_number_|defaultDeliveryTime|Delivery time in (working) days.|No|
|[ApiObjectReference](#apiobjectreference)|deliveryMethodRef|reference to the delivery method|No|
|[ApiObjectReference](#apiobjectreference)|deliveryTermRef|reference to the delivery term|No|
|_boolean_|dropShippingAllowed|Indicates whether drop shipping is allowed.|No|
|_boolean_|dunning|Should this be dunned?|No|
|_number_|freeShippingValue|Free of freight costs from.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_number_|minimumOrderValue|Minimum order value.|No|
|_string_|number|number of supplier|No|
|_boolean_|orderBlocked|Order block.|No|
|_string_|ourNumber|suppliers number for us|No|
|[ApiObjectReference](#apiobjectreference)|paymentMethodRef|reference to the payment method|No|
|[ApiObjectReference](#apiobjectreference)|paymentTermRef|reference to the payment term|No|
|_string_|performanceCountryCode|country code performance country IsoAlpha3|No|
|_boolean_|permissibleForOrderProposal|Eligible for inclusion in order proposals.|No|
|[ApiObjectReference](#apiobjectreference)|responsibleUserRef|reference to responsible user|No|
|[ApiObjectReference](#apiobjectreference)|supplierGroupRef|Supplier group.|No|
|_boolean_|taxable|Taxable or tax free.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## TagDto

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|color|Color for displaying the tag.|No|
|_string_|editColor|Color in the management UI.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Tag label.|No|
|_string_|searchColor|Color in the search UI.|No|
|[ApiCreatableReference](#apicreatablereference)|tagGroup|Tag group.|No|
|[TagType](#tagtype)|type|Tag type.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## TagType

| Value | Description |
| :---- | :---------- |
|COMMON||
|ACCOUNT||
|PRODUCT||
|ASSET||
|DOCUMENT||
|OPEN_ITEM||
|CRM_COMMON||
|CRM_TASK||
|CRM_DEAL||
|CRM_PROJECT||
|DMS_SHELF_DOCUMENT||


## TaskOutputFilterData
### Description
Filter details for task output.

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|event|Sent event.|Yes|
|Array<[ScriptingReferenceable](#scriptingreferenceable)>|links|Reference links.|Yes|
|_string_|masterId|Master id.|Yes|
|[ScriptingReferenceable](#scriptingreferenceable)|referenceable|Reference.|Yes|



## TaxIdForeignCountry

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|countryCode|ISO 2 Code of the country this tax ID is used for|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|taxId|Tax ID of the company in the associated country|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## TaxIdVerificationState

| Value | Description |
| :---- | :---------- |
|NOT_YET_VERIFIED||
|VALID||
|VALID_WITH_INVALID_ADDRESS||
|INVALID||
|NOT_NEEDED||


## TaxPerformanceLocationType

| Value | Description |
| :---- | :---------- |
|DOMESTIC||
|EUROPEAN_COMMUNITY||
|INTERNATIONAL||


## TaxRate

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|is this tax-rate active (selectable)|Yes|
|_string_|countryCode|the country code for this tax-rate|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_number_|rate|the rate of this tax-rate|No|
|[ApiCreatableReference](#apicreatablereference)|typeRef|a type lable, this tax-rate is associated with. this label is used as a selector in the TaxSchema resource|No|
|[ScriptingDate](#scriptingdate)|validFrom|the date, this entry is valid from|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## TaxSituationOrigin

| Value | Description |
| :---- | :---------- |
|UNDEFINED||
|USER_DEFINED||
|FROM_CUSTOMER||
|FROM_SUPPLIER||
|FROM_SALES_AGENT||
|FROM_DELIVERY_ADDRESS||
|FROM_DEFAULT_ADDRESS||
|FROM_OWN_ADDRESS||
|FROM_TAX_ID||


## TaxStateType

| Value | Description |
| :---- | :---------- |
|TAX_FREE||
|TAX_ABLE||


## TaxableOrigin

| Value | Description |
| :---- | :---------- |
|FROM_ACCOUNT||
|USER_DEFINED||


## TextEnumCreate

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|active|Yes|
|[EavTextenumeration](#eavtextenumeration)|custom|Custom data.|No|
|_string_|groupKey|Text enumeration group.|No|
|_string_|label|Enumeration value.|No|
|_boolean_|visible|Visible.|No|



## TextEnumGet

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|active|Yes|
|[EavTextenumeration](#eavtextenumeration)|custom|Custom data.|No|
|_string_|groupKey|Text enumeration group.|Yes|
|[Long](#long)|id|Unique identifier.|Yes|
|_string_|label|Enumeration value.|No|
|_boolean_|systemPresetting|System presetting.|Yes|
|_boolean_|visible|Visible.|No|



## TextPosition

| Value | Description |
| :---- | :---------- |
|HEADER_TEXT||
|FOOTER_TEXT||


## TextTemplate

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|accountId|Account these templates apply to.|No|
|_boolean_|active|Is this text template active?|Yes|
|[Long](#long)|articleId|Article these templates apply to.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Text template label.|No|
|Array<[LocalizedTextTemplateContent](#localizedtexttemplatecontent)>|languageSpecificContents|Texts in the offered languages.|No|
|_boolean_|notTransferableIntoFurtherDocuments|The generated DocumentText appears in the document it is inserted or resolved in, but is not transferred into any further successor document.|No|
|[TextPosition](#textposition)|position|Generated DocumentText position.|No|
|_boolean_|resolveContentInFollowUpDocument|Should the text template content only be resolved when the document is transferred?|No|
|[ApiObjectReference](#apiobjectreference)|salesChannelRef|Sales channel.|No|
|_boolean_|separateLine|Is a separate DocumentLine created for the text template?|No|
|Array<[ApiObjectReference](#apiobjectreference)>|sourceDocumentTypes|Predecessor document types; together with the target document types they define the transitions this template applies to.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|targetDocumentTypes|Target document types; together with the predecessor document types they define the transitions this template applies to.|No|
|[TextTemplate$TextTemplateType](#texttemplatetexttemplatetype)|templateType|Template purpose.|No|
|_boolean_|transferableIntoSubsequentDocuments|Transfer the generated DocumentTexts when moving to successor documents?|No|
|Array<[TextTemplate$UiHintType](#texttemplateuihinttype)>|uiHintTypes|When a UI hint is shown.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## TextTemplate$TextTemplateType

| Value | Description |
| :---- | :---------- |
|UI_HINT||
|AUTOMATIC||
|MANUAL||


## TextTemplate$UiHintType

| Value | Description |
| :---- | :---------- |
|UI_HINT_MASTER_DATA||
|UI_HINT_DOCUMENT||


## TssSignature

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|externalReference|External reference.|Yes|
|_string_|responseData|TSS response data.|Yes|
|_number_|revision|Revision|Yes|
|[TssSignature$TssSignatureStatus](#tsssignaturetsssignaturestatus)|status|Signing status.|Yes|



## TssSignature$TssSignatureStatus

| Value | Description |
| :---- | :---------- |
|FINISHED||
|ACTIVE||
|CANCELLED||
|ERROR||


## TunnelRestrictionCode

| Value | Description |
| :---- | :---------- |
|A||
|B||
|C||
|D||
|E||


## UUID


## UnitTypeReference

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|abbreviation|unique abbreviation|No|
|[Long](#long)|id|unit type id|No|
|_string_|name|descriptive name|No|



## UpdateDocumentRequest
### Description
Details for updating a document

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Document](#document)|document|The document|No|
|Array<[AdditionalParameter](#additionalparameter)>|parameters|Additional parameters|No|



## User

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is the user active?|Yes|
|[UUID](#uuid)|appIdentifier|App-Identifier|Yes|
|_string_|emailAddress|email-address|No|
|_boolean_|emailVerified|is the email verified|Yes|
|_string_|firstName|first-name|No|
|Array<[ApiObjectReference](#apiobjectreference)>|groups|Groups.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|lastName|last-name|No|
|_boolean_|owner|Is owner user?|Yes|
|[Long](#long)|referencedCustomerUserId|Referenced customer user identifier (CustomerUserEntity.id from vab-manager).|Yes|
|Array<[ApiObjectReference](#apiobjectreference)>|roles|Roles.|No|
|[CommonUserType](#commonusertype)|type|User type|No|
|_string_|username|username|No|
|[ScriptingDateTime](#scriptingdatetime)|validTo|Valid to|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## VDate
### Description
Represents a date.
### Alias definition
`Date | string`


## VDateTime
### Description
Represents a timestamp.
### Alias definition
`Date | string`


## VTime
### Description
Represents a time of day.
### Alias definition
`string`


## ValueType

| Value | Description |
| :---- | :---------- |
|PERCENT||
|FIX||


## VariantAttribute

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is this active?|Yes|
|_string_|description|Description.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|_string_|identifier|Unique identifier.|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|Array<[VariantDescription](#variantdescription)>|labels|Label (multilingual).|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## VariantAttributeListing

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[EavVariantattributelisting](#eavvariantattributelisting)|custom|Custom fields.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ApiObjectReference](#apiobjectreference)|salesChannelRef|Sales channel.|No|
|[ApiObjectReference](#apiobjectreference)|variantAttributeRef|Variant attribute.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## VariantDescription

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Label.|No|
|_string_|languageCode|Language.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## VariantSchema

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_boolean_|active|Is this active?|Yes|
|Array<[ApiObjectReference](#apiobjectreference)>|attributeRefs|Assigned attributes.|No|
|_string_|description|Description.|No|
|Array<[ApiObjectReference](#apiobjectreference)>|eligibleValueRefs|Eligible values.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|_string_|label|Label.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## VariantValue

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|abbreviation|Abbreviation.|No|
|_boolean_|active|Is this active?|Yes|
|[ApiObjectReference](#apiobjectreference)|attributeRef|Variant attribute.|Yes|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|Array<[VariantDescription](#variantdescription)>|labels|Multilingual labels.|No|
|[Long](#long)|sortOrder|Sort order.|No|
|[UnitTypeReference](#unittypereference)|unitTypeRef|Reference to a unit type.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## VariantValueListing

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[EavVariantvaluelisting](#eavvariantvaluelisting)|custom|Custom fields.|No|
|[Long](#long)|id|Unique identifier of the Object|No|
|[MetaInfo](#metainfo)|info|MetaInformations for this Object|Yes|
|[ApiObjectReference](#apiobjectreference)|salesChannelRef|Sales channel.|No|
|[ApiObjectReference](#apiobjectreference)|variantValueRef|Variant attribute value.|No|
|[Long](#long)|version|Version Identifier for this Object (for PUT)|No|



## VariantValueReference

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|_string_|description|Description.|Yes|
|[Long](#long)|id|Identifier|No|
|_string_|label|Label.|Yes|
|[ApiObjectReference](#apiobjectreference)|variantAttributeRef|Variant attribute.|Yes|



## WorkflowInstanceDetails

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[Long](#long)|id||No|
|[EWorkflowInstanceState](#eworkflowinstancestate)|state||No|


