import {
    Long, VTime
} from "./base_types"

import {
    EavAccount, EavAccountaddress, EavAccountlisting, EavAccountperson, 
    EavArticle, EavArticleListing, EavArticleListingDescription, 
    EavArticleserialnumber, EavAsset, EavContact, EavCrmactivity, EavCrmdeal, 
    EavCrmproject, EavCrmtask, EavCrmtaskform, EavDocument, EavDocumentline, 
    EavDocumentlinecomponent, EavFabrication, EavFabricationline, 
    EavFabricationlinecomponent, EavProductgroup, EavProductmaingroup, 
    EavSalesagent, EavShelfdocument, EavShelfshare, EavTextenumeration, 
    EavVariantattributelisting, EavVariantvaluelisting
} from "./eav_types"

export const enum AccessoryInsertTerm {
    MANUAL = 'MANUAL',
    AUTOMATIC_QUANTITY_IF_ACCESSORY_INSERTED = 'AUTOMATIC_QUANTITY_IF_ACCESSORY_INSERTED',
    AUTOMATIC_PROPORTIONAL_QUANTITY = 'AUTOMATIC_PROPORTIONAL_QUANTITY',
    AUTOMATIC_FIXED_QUANTITY = 'AUTOMATIC_FIXED_QUANTITY'
}

export interface Account {

    /**
     * Account time zone (or time zone offset).
     */
    "accountZoneId": AccountZoneId | null;

    /**
     * Accounting group, used as criterion of the ledger assignment.
     */
    get "accountingGroupRef"(): ApiObjectReference | null;
    set "accountingGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Is account active?
     */
    readonly "active": boolean | null;

    /**
     * Default address of account
     */
    "defaultAddress": AccountAddress;

    /**
     * All addresses except the default address. Use the endpoints under /erp/accounts/{id}/addresses to read and maintain the addresses of an account.
     */
    "addresses": Array<AccountAddress> | null;

    /**
     * Reference to the target document category after the picking.
     */
    get "afterPickingTargetDocumentTypeRef"(): ApiObjectReference | null;
    set "afterPickingTargetDocumentTypeRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Is the account anonymized?
     */
    readonly "anonymized": boolean | null;

    /**
     * Business relation type.
     */
    "businessRelationType": BusinessRelationType;

    /**
     * calculation mode of this document
     */
    "calculationMode": CalculationMode | null;

    /**
     * companyLegal for this account
     */
    get "companyLegalRef"(): ApiCreatableReference | null;
    set "companyLegalRef"(value: (ApiCreatableReference | Long) | null);

    /**
     * Commercial register identifier.
     */
    "companyRegister": string | null;

    /**
     * Cost center.
     */
    "costCenter": string | null;

    /**
     * currency code  IsoAlpha3
     */
    "currencyCode": string | null;

    /**
     * Custom account data
     */
    "custom": EavAccount | null;

    /**
     * Customer of this account
     */
    "customer": Customer | null;

    /**
     * Display name.
     */
    readonly "displayName": string | null;

    /**
     * Dunning block.
     */
    "dunningBlock": boolean;

    /**
     * Has this Account a possible duplicate
     */
    "hasActiveDuplicates": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Initial contact at.
     */
    "initialContactAt": ScriptingDate | null;

    /**
     * first contact type for this account
     */
    get "initialContactTypeRef"(): ApiCreatableReference | null;
    set "initialContactTypeRef"(value: (ApiCreatableReference | Long) | null);

    /**
     * Account language.
     */
    "languageCode": string | null;

    /**
     * Credit limit currency (ISO Alpha-3).
     */
    readonly "loanCurrencyCode": string | null;

    /**
     * Currently calculated values for the account credit limit.
     */
    readonly "loanValue": AccountLoanValue | null;

    /**
     * Competent local court.
     */
    "localCourt": string | null;

    /**
     * Manufacturer of this account
     */
    "manufacturer": AccountManufacturer | null;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * Address number.
     */
    "number": string | null;

    /**
     * Total payables.
     */
    readonly "payablesSum": number | null;

    /**
     * Total payables currency (ISO Alpha-3).
     */
    readonly "payablesSumCurrencyCode": string | null;

    /**
     * Payment advice handling that overrides the payment template. Without a value the setting of the payment template applies
     */
    "paymentAdviceMode": PaymentAdviceMode | null;

    /**
     * Default contact person.
     */
    "defaultPerson": AccountPerson | null;

    /**
     * Contact persons. Use the endpoints under /erp/accounts/{id}/persons to read and maintain the contact persons of an account.
     */
    "persons": Array<AccountPerson> | null;

    /**
     * Total receivables.
     */
    readonly "receivablesSum": number | null;

    /**
     * Total receivables currency (ISO Alpha-3).
     */
    readonly "receivablesSumCurrencyCode": string | null;

    /**
     * Account relations.
     */
    "relations": Array<AccountRelation> | null;

    /**
     * Remark.
     */
    "remark": string | null;

    /**
     * Report group, if it deviates from the default.
     */
    get "reportGroupRef"(): ApiObjectReference | null;
    set "reportGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Responsible user.
     */
    get "responsibleUserRef"(): ApiObjectReference | null;
    set "responsibleUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Sales Agent of this account
     */
    "salesAgent": SalesAgent | null;

    /**
     * Supplier of this account
     */
    "supplier": Supplier | null;

    /**
     * List of tags
     */
    "tags": Array<TagDto> | null;

    /**
     * Tax numbers.
     */
    "taxIds": Array<TaxIdForeignCountry> | null;

    /**
     * Is the tax liability reversed under §13b UStG?
     */
    "taxLiabilityReversed": boolean;

    /**
     * Tax number.
     */
    "taxNumber": string | null;

    /**
     * list of types, this account is used for (e.g. CUSTOMER, SUPPLIER, 
     */
    "types": Array<AccountType> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface AccountAddress {

    /**
     * Additional address line1
     */
    "additionalAddressLine1": string | null;

    /**
     * Additional address line2
     */
    "additionalAddressLine2": string | null;

    /**
     * Leitweg-ID
     */
    "buyerReference": string | null;

    /**
     * calculation mode of this address
     */
    "calculationMode": CalculationMode | null;

    /**
     * City
     */
    "city": string | null;

    /**
     * Contacts
     */
    "contacts": Array<Contact> | null;

    /**
     * Country code
     */
    "countryCode": string | null;

    /**
     * Custom data.
     */
    "custom": EavAccountaddress | null;

    /**
     * is this the default address of the account
     */
    readonly "defaultAddress": boolean;

    /**
     * Default contacts
     */
    readonly "defaultContacts": Map<ContactTypeType, Contact> | null;

    /**
     * Default for the account type.
     */
    "defaultForType": boolean;

    /**
     * Deviating delivery method.
     */
    get "deviatingDeliveryMethodRef"(): ApiObjectReference | null;
    set "deviatingDeliveryMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Deviating delivery terms.
     */
    get "deviatingDeliveryTermRef"(): ApiObjectReference | null;
    set "deviatingDeliveryTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Deviating payment method.
     */
    get "deviatingPaymentMethodRef"(): ApiObjectReference | null;
    set "deviatingPaymentMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Deviating payment terms.
     */
    get "deviatingPaymentTermRef"(): ApiObjectReference | null;
    set "deviatingPaymentTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * EN16931 profile.
     */
    "en16931Profile": EN16931Profile | null;

    /**
     * EORI number.
     */
    "eoriNumber": string | null;

    /**
     * GLN/ILN as location identifier for this address
     */
    "globalLocationNumber": string | null;

    /**
     * Homepage URL
     */
    "homepageUrl": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Address language.
     */
    "languageCode": string | null;

    /**
     * latitude
     */
    "latitude": number | null;

    /**
     * Longitude
     */
    "longitude": number | null;

    /**
     * Associated manufacturer.
     */
    get "manufacturerRef"(): ApiObjectReference | null;
    set "manufacturerRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Name1
     */
    "name1": string;

    /**
     * Name2
     */
    "name2": string | null;

    /**
     * Name3
     */
    "name3": string | null;

    /**
     * Parcel provider
     */
    "parcelProvider": string | null;

    /**
     * Parcel station
     */
    "parcelStation": string | null;

    /**
     * Parcel station customer number
     */
    "parcelStationCustomerNumber": string | null;

    /**
     * Post office box
     */
    "postOfficeBox": string | null;

    /**
     * Postcode
     */
    "postcode": string | null;

    /**
     * Region
     */
    get "regionRef"(): ApiObjectReference | null;
    set "regionRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Special remark.
     */
    "remark": string | null;

    /**
     * salutation for this address
     */
    get "salutationRef"(): ApiObjectReference | null;
    set "salutationRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Street
     */
    "street": string | null;

    /**
     * Street address number
     */
    "streetAddressNumber": string | null;

    /**
     * State of the last validation of the tax id number/ UST-ID-Nr.?
     */
    readonly "taxIdVerificationState": TaxIdVerificationState | null;

    /**
     * Tax identification number (VAT ID).
     */
    "taxIdentificationNumber": string | null;

    /**
     * Title
     */
    get "titleRef"(): ApiCreatableReference | null;
    set "titleRef"(value: (ApiCreatableReference | Long) | null);

    /**
     * the kind of usages for this address
     */
    "types": Array<ApiCreatableReference> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface AccountBankdetail {

    /**
     * account from, if differs from account-address
     */
    "accountFrom": string | null;

    /**
     * Is active?
     */
    readonly "active": boolean | null;

    /**
     * city of the bank
     */
    "bankCity": string | null;

    /**
     * name of the bank
     */
    "bankName": string | null;

    /**
     * post-code of the bank
     */
    "bankPostCode": string | null;

    /**
     * BIC
     */
    "bic": string | null;

    /**
     * Is default bank?
     */
    "defaultBank": boolean;

    /**
     * IBAN
     */
    "iban": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Tax performance location type for which this is the main bank account.
     */
    "mainBankAccountType": TaxPerformanceLocationType | null;

    /**
     * origin info
     */
    "originInfo": string | null;

    /**
     * origin type
     */
    "originType": AccountBankdetail$OriginType;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum AccountBankdetail$OriginType {
    FRONTEND = 'FRONTEND',
    IMPORT = 'IMPORT'
}

export const enum AccountBillingType {
    GROSS = 'GROSS',
    NET = 'NET'
}

export interface AccountListing {

    /**
     * Address.
     */
    get "accountRef"(): ApiObjectReference;
    set "accountRef"(value: (ApiObjectReference | Long));

    /**
     * Custom field.
     */
    "custom": EavAccountlisting | null;

    /**
     * Is the customer listed?
     */
    "customerListed": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Is the manufacturer listed?
     */
    "manufacturerListed": boolean;

    /**
     * Sales channel.
     */
    get "salesChannelRef"(): ApiObjectReference;
    set "salesChannelRef"(value: (ApiObjectReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface AccountLoanValue {

    /**
     * Account.
     */
    "accountId": Long;

    /**
     * Current document amount.
     */
    "currentDocumentLoan": number | null;

    /**
     * Current loan.
     */
    "currentLoan": number | null;

    /**
     * Credit amount exceeded.
     */
    "exceededLoan": number | null;

    /**
     * Credit limit.
     */
    "maximalLoan": number | null;

    /**
     * Amount from orders.
     */
    "nonInvoicedDocumentLoan": number | null;

    /**
     * Amount from payables (negative).
     */
    "payablesSum": number | null;

    /**
     * Amount from receivables.
     */
    "receivableLoan": number | null;

    /**
     * Remaining amount until the credit limit is reached.
     */
    "remainingLoan": number | null;

    /**
     * Amount not taken into account.
     */
    "unconsideredAmount": number | null;
}

export interface AccountManufacturer {

    /**
     * active true/false
     */
    readonly "active": boolean | null;

    /**
     * Is the recommended retail price mandatory?
     */
    "forcedRecommendedRetailPrice": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Descriptions.
     */
    "labels": Array<AccountManufacturerDescription> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface AccountManufacturerDescription {

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label.
     */
    "label": string;

    /**
     * Description language.
     */
    "languageCode": string;

    /**
     * Manufacturer URL.
     */
    "manufacturerUrl": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum AccountOrderStackProcessingType {
    ACCORDING_TO_CRITERIA = 'ACCORDING_TO_CRITERIA',
    ONLY_FULL_ORDER = 'ONLY_FULL_ORDER',
    ONLY_FULL_ORDER_LINES = 'ONLY_FULL_ORDER_LINES',
    AVAILABLE_QUANTITIES = 'AVAILABLE_QUANTITIES',
    NO_PROCESSING = 'NO_PROCESSING',
    FULL_ORDER_LINES_MAX_TWO_PARTIAL_DELIVERIES = 'FULL_ORDER_LINES_MAX_TWO_PARTIAL_DELIVERIES',
    AVAILABLE_QUANTITIES_MAX_TWO_PARTIAL_DELIVERIES = 'AVAILABLE_QUANTITIES_MAX_TWO_PARTIAL_DELIVERIES',
    FULL_ORDER_LINES_MAX_THREE_PARTIAL_DELIVERIES = 'FULL_ORDER_LINES_MAX_THREE_PARTIAL_DELIVERIES',
    AVAILABLE_QUANTITIES_MAX_THREE_PARTIAL_DELIVERIES = 'AVAILABLE_QUANTITIES_MAX_THREE_PARTIAL_DELIVERIES',
    AVAILABLE_QUANTITIES_FINISH_ORDER = 'AVAILABLE_QUANTITIES_FINISH_ORDER'
}

export interface AccountPerson {

    /**
     * Is this active?
     */
    readonly "active": boolean | null;

    /**
     * Comment.
     */
    "comment": string | null;

    /**
     * List of contacts
     */
    "contacts": Array<Contact> | null;

    /**
     * Custom data.
     */
    "custom": EavAccountperson | null;

    /**
     * Date of birth
     */
    "dateOfBirth": ScriptingDate | null;

    /**
     * Default contacts
     */
    readonly "defaultContacts": Map<ContactTypeType, Contact> | null;

    /**
     * Default contact person.
     */
    readonly "defaultPerson": boolean;

    /**
     * First name
     */
    "firstName": string | null;

    /**
     * Gender
     */
    "gender": PersonGenderType | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Initial contact at.
     */
    "initialContactAt": ScriptingDate | null;

    /**
     * First contact type for this account person
     */
    get "initialContactTypeRef"(): ApiCreatableReference | null;
    set "initialContactTypeRef"(value: (ApiCreatableReference | Long) | null);

    /**
     * Job area
     */
    "jobArea": string | null;

    /**
     * jobType
     */
    get "jobTypeRef"(): ApiCreatableReference | null;
    set "jobTypeRef"(value: (ApiCreatableReference | Long) | null);

    /**
     * Label.
     */
    "label": string | null;

    /**
     * Lastname
     */
    "lastName": string;

    /**
     * Locale
     */
    "locale": string | null;

    /**
     * Middle name
     */
    "middleName": string | null;

    /**
     * Special remark.
     */
    "remark": string | null;

    /**
     * salutation for this person
     */
    get "salutationRef"(): ApiObjectReference | null;
    set "salutationRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Sort order.
     */
    "sortOrder": Long | null;

    /**
     * List of tags
     */
    "tags": Array<TagDto> | null;

    /**
     * Title
     */
    get "titleRef"(): ApiCreatableReference | null;
    set "titleRef"(value: (ApiCreatableReference | Long) | null);

    /**
     * Assigned user (for the own account).
     */
    get "userRef"(): ApiObjectReference | null;
    set "userRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface AccountRelation {

    /**
     * Comment.
     */
    "comment": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Related account
     */
    get "relatedAccountRef"(): ApiObjectReference;
    set "relatedAccountRef"(value: (ApiObjectReference | Long));

    /**
     * Relation type
     */
    get "relationTypeRef"(): ApiCreatableReference;
    set "relationTypeRef"(value: (ApiCreatableReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum AccountType {
    CUSTOMER = 'CUSTOMER',
    SUPPLIER = 'SUPPLIER',
    MANUFACTURER = 'MANUFACTURER',
    SERVICE_PROVIDER = 'SERVICE_PROVIDER',
    MERCHANT = 'MERCHANT',
    SALES_AGENT = 'SALES_AGENT',
    COMPANY = 'COMPANY',
    PROSPECTIVE = 'PROSPECTIVE'
}

export const enum AccountZoneId {
    ACT = 'ACT',
    AET = 'AET',
    AGT = 'AGT',
    ART = 'ART',
    AST = 'AST',
    BET = 'BET',
    BST = 'BST',
    CAT = 'CAT',
    CNT = 'CNT',
    CST = 'CST',
    CTT = 'CTT',
    EAT = 'EAT',
    ECT = 'ECT',
    IET = 'IET',
    IST = 'IST',
    JST = 'JST',
    MIT = 'MIT',
    NET = 'NET',
    NST = 'NST',
    PLT = 'PLT',
    PNT = 'PNT',
    PRT = 'PRT',
    PST = 'PST',
    SST = 'SST',
    VST = 'VST',
    EST = 'EST',
    MST = 'MST',
    HST = 'HST'
}

export interface AdditionalParameter {

    /**
     * key for this parameter
     */
    "key": string;

    /**
     * value for this parameter
     */
    "value": object | null;
}

export interface ApiCreatableReference {

    /**
     * a short description
     */
    readonly "description": string | null;

    /**
     * Identifier
     */
    "id": Long | null;

    /**
     * a label
     */
    "label": string | null;
}

export interface ApiObjectReference {

    /**
     * Active.
     */
    readonly "active": boolean | null;

    /**
     * a short description
     */
    readonly "description": string | null;

    /**
     * Identifier
     */
    "id": Long;

    /**
     * a label
     */
    readonly "label": string | null;
}

export interface Article {

    /**
     * active
     */
    readonly "active": boolean | null;

    /**
     * Article will be added to content of created parcels.
     */
    "addToParcelContent": boolean | null;

    /**
     * alternative name of this product
     */
    "alternativeName": string | null;

    /**
     * Information about the connection between the asset and the Article.
     */
    "articleAssetInformation": ArticleAssetInformation | null;

    /**
     * Options for calculating the availability.
     */
    "availabilityDetermination": ArticleAvailabilityDetermination | null;

    /**
     * Is the article deliverable on its own?
     */
    "availableAlone": boolean | null;

    /**
     * Is this the product's base article?
     */
    "baseArticle": boolean | null;

    /**
     * base capacity
     */
    "baseCapacity": number | null;

    /**
     * base capacity unit
     */
    get "baseCapacityUnit"(): UnitTypeReference | null;
    set "baseCapacityUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * Base price unit.
     */
    "basePriceUnit": number | null;

    /**
     * capacity
     */
    "capacity": number | null;

    /**
     * capacity unit
     */
    get "capacityUnit"(): UnitTypeReference | null;
    set "capacityUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * Is this article eligible for the payment discount?
     */
    "cashDiscountable": boolean | null;

    /**
     * Is this article eligible for commission?
     */
    "commissionable": boolean | null;

    /**
     * Quota article.
     */
    get "contingentArticleRef"(): ApiObjectReference | null;
    set "contingentArticleRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Schema to distribute the costs of this article onto other purchase lines.
     */
    get "costDistributionSchemaRef"(): ApiObjectReference | null;
    set "costDistributionSchemaRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Country code
     */
    "countryOfOriginRef": CountryReference | null;

    /**
     * Product custom data
     */
    "custom": EavArticle | null;

    /**
     * Customs tariff number.
     */
    readonly "customsTariffNumber": string | null;

    /**
     * Dangerous goods information.
     */
    "dangerousGoodInformation": DangerousGoodInformation | null;

    /**
     * The article is dangerous goods.
     */
    "dangerousGoods": boolean | null;

    /**
     * Predefined production costs.
     */
    "defaultFabricationCost": number | null;

    /**
     * Is the article still deliverable?
     */
    "deliverable": boolean;

    /**
     * reference to DeliveryMethod
     */
    get "deliveryMethodRef"(): ApiObjectReference | null;
    set "deliveryMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * description of this product
     */
    "description": string | null;

    /**
     * Should the average purchase price be calculated?
     */
    "determineAvgPurchasePrice": boolean | null;

    /**
     * Default for fabrication articles whether they get disassembled into their components on goods arrival.
     */
    "disassemblyOnGoodsArrivalDefault": boolean | null;

    /**
     * Discount group.
     */
    get "discountGroupRef"(): ApiObjectReference | null;
    set "discountGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Is this article eligible for discount?
     */
    "discountable": boolean | null;

    /**
     * Drop shipping policy.
     */
    "dropShippingPolicy": DropShippingPolicy;

    /**
     * Expiry date type.
     */
    "expiryDateType": ArticleSerialExpiryDateType | null;

    /**
     * Fabrication.
     */
    "fabrication": boolean | null;

    /**
     * Component fabrication.
     */
    "fabricationOfComponents": FabricationOfComponents | null;

    /**
     * Is the recommended retail price mandatory?
     */
    "forcedRecommendedRetailPrice": boolean | null;

    /**
     * Freely pickable.
     */
    "freelyPickable": boolean | null;

    /**
     * weight and size inc. packaging
     */
    "grossMetric": Article$Metric | null;

    /**
     * gross sales prices
     */
    "grossSalesPrice": number | null;

    /**
     * gross Volume in cubic meters
     */
    "grossVolumeInCubicMeters": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * all (external) product numbers (SKU, EAN, ...)
     */
    "identifiers": Array<ArticleIdentifier> | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Average purchase price (initial value).
     */
    "initialAvgPurchasePrice": number | null;

    /**
     * Last purchase price (initial value).
     */
    "initialLastPurchasePrice": number | null;

    /**
     * Restriction to a country.
     */
    "languageCode": string | null;

    /**
     * Should the article be listed?
     */
    "listed": boolean | null;

    /**
     * Product custom data
     */
    "listingCustom": EavArticleListing | null;

    /**
     * description custom data
     */
    "listingDescriptionCustom": EavArticleListingDescription | null;

    /**
     * Listing identifier.
     */
    "listingId": Long | null;

    /**
     * Current listing state.
     */
    readonly "listingState": ListingState | null;

    /**
     * Last listingState update.
     */
    readonly "listingStateChangeTime": ScriptingDateTime | null;

    /**
     * A lot must be assigned when booking into a sales storage (for serial types LOT and BEST_BEFORE).
     */
    "lotOnlyRequiredWhenBookedToSalesStorage": boolean;

    /**
     * Article number.
     */
    "manufacturerArticleNumber": string | null;

    /**
     * Manufacturer.
     */
    get "manufacturerRef"(): ApiObjectReference | null;
    set "manufacturerRef"(value: (ApiObjectReference | Long) | null);

    /**
     * is this product mergeable to another package-variant
     */
    "mergeable": boolean | null;

    /**
     * Minimum remaining shelf life outgoing (days): minimum remaining shelf life in days an article must still have when sold.
     */
    "minimumRemainingDaysBeforeExpiryDateForGoodsIssued": number | null;

    /**
     * Minimum remaining shelf life incoming (days): minimum remaining shelf life in days an article must still have when booked into a sales storage.
     */
    "minimumRemainingDaysBeforeExpiryDateOnGoodsReceipt": number | null;

    /**
     * name of this product
     */
    "name": string | null;

    /**
     * Demand determination based on reservations only.
     */
    "needsAssessmentOnlyOnReservationBasis": boolean;

    /**
     * weight and size w.o. packaging
     */
    "netMetric": Article$Metric | null;

    /**
     * net sales prices
     */
    "netSalesPrice": number | null;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * unique product number
     */
    "number": string | null;

    /**
     * Dissolution into container articles on incoming goods.
     */
    get "onGoodsArrivalConvertIntoBundleArticleRef"(): ApiObjectReference | null;
    set "onGoodsArrivalConvertIntoBundleArticleRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Manual fabrication only.
     */
    "onlyManualFabrication": boolean | null;

    /**
     * Eligible for inclusion in order proposals.
     */
    "permissibleForOrderProposal": boolean | null;

    /**
     * Allowed types of picking.
     */
    "pickingType": ArticlePickingType | null;

    /**
     * Price base.
     */
    "priceBase": ArticlePriceBase | null;

    /**
     * Price look-up code (PLU).
     */
    "priceLookUpCode": string | null;

    /**
     * Label printing settings.
     */
    "printLabelSettings": ArticlePrintLabelSettings | null;

    /**
     * Only for quota articles: should the billing print a note that no quota is available?
     */
    "printWarningIfNoContingentAvailable": boolean | null;

    /**
     * reference to Product Group
     */
    get "productGroupRef"(): ApiObjectReference;
    set "productGroupRef"(value: (ApiObjectReference | Long));

    /**
     * reference to Product
     */
    get "productRef"(): ApiObjectReference | null;
    set "productRef"(value: (ApiObjectReference | Long) | null);

    /**
     * type of this article
     */
    "productType": ProductType | null;

    /**
     * unit-type of this product
     */
    get "productUnit"(): UnitTypeReference | null;
    set "productUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * is this product purchasable
     */
    "purchasable": boolean | null;

    /**
     * Special remark.
     */
    "remark": string | null;

    /**
     * Responsible user.
     */
    get "responsibleUserRef"(): ApiObjectReference | null;
    set "responsibleUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Is this returnable?
     */
    "returnable": boolean;

    /**
     * Sales unit.
     */
    "salesUnit": number | null;

    /**
     * is this product sellable
     */
    "sellable": boolean | null;

    /**
     * is this product sellable without any quantity at the stock
     */
    "sellableWithoutStock": boolean | null;

    /**
     * Serial number labeling type.
     */
    "serialNumberLabelingType": ArticleSerialNumberLabelingType | null;

    /**
     * serial-type of this article
     */
    "serialType": ArticleSerialType | null;

    /**
     * Shipping label printing.
     */
    "shippingLabelPrinting": boolean | null;

    /**
     * is this product solvable to another package-variant
     */
    "solvable": boolean | null;

    /**
     * Kommissionierungshinweis
     */
    "storageInfo": string | null;

    /**
     * Product tags.
     */
    "tags": Array<TagDto> | null;

    /**
     * Target trading margin.
     */
    "targetTradingMargin": number | null;

    /**
     * Is the tax liability reversed under §13b UStG?
     */
    "taxLiabilityReversed": boolean | null;

    /**
     * reference to TaxSchema
     */
    get "taxSchemaRef"(): ApiObjectReference | null;
    set "taxSchemaRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Warranty in months.
     */
    "warrantyInMonths": number | null;

    /**
     * Work unit in minutes.
     */
    "workUnitInMinutes": number | null;
}

export interface Article$Metric {

    /**
     * size unit
     */
    get "sizeUnit"(): UnitTypeReference | null;
    set "sizeUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * size
     */
    "sizeX": number | null;

    /**
     * size
     */
    "sizeY": number | null;

    /**
     * size
     */
    "sizeZ": number | null;

    /**
     * weight
     */
    "weight": number | null;

    /**
     * weight unit
     */
    get "weightUnit"(): UnitTypeReference | null;
    set "weightUnit"(value: (UnitTypeReference | Long) | null);
}

export interface ArticleAssetInformation {

    /**
     * Create the asset for this document category.
     */
    "createAssetOnDocumentCategory": AssetCreateOnDocumentCategory | null;

    /**
     * Create the asset automatically on sale.
     */
    "createAssetOnSale": boolean;

    /**
     * Create assets automatically on stock receipt.
     */
    "createAssetOnStorageEntry": boolean;

    /**
     * Asset type to create.
     */
    "createWithAssetType": AssetType | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ArticleAvailabilityDetermination {

    /**
     * How quantities in picking are handled.
     */
    "inPicking": ArticleAvailabilityDetermination$Operation | null;

    /**
     * How the stock is handled.
     */
    "inStock": ArticleAvailabilityDetermination$Operation | null;

    /**
     * How ordered quantities are handled.
     */
    "ordered": ArticleAvailabilityDetermination$Operation | null;

    /**
     * How reorder levels are handled.
     */
    "reporting": ArticleAvailabilityDetermination$Operation | null;

    /**
     * How reserved quantities are handled.
     */
    "reserved": ArticleAvailabilityDetermination$Operation | null;
}

export const enum ArticleAvailabilityDetermination$Operation {
    IGNORE = 'IGNORE',
    ADD = 'ADD',
    SUBTRACT = 'SUBTRACT'
}

export interface ArticleBundleConversionInfo {

    /**
     * Article the information here belongs to.
     */
    "articleRef": ProductArticleRef | null;

    /**
     * Possible targets for the dissolution.
     */
    "dissolveRatios": Array<ArticleConversionRatio> | null;

    /**
     * Possible targets for the merging.
     */
    "mergeRatios": Array<ArticleConversionRatio> | null;
}

export interface ArticleConversionRatio {

    /**
     * Article.
     */
    "articleRef": ProductArticleRef | null;

    /**
     * Factor.
     */
    "factor": number | null;

    /**
     * Source unit.
     */
    get "sourceUnitTypeRef"(): UnitTypeReference | null;
    set "sourceUnitTypeRef"(value: (UnitTypeReference | Long) | null);
}

export interface ArticleCustomer {

    /**
     * Account display name.
     */
    readonly "accountDisplayName": string | null;

    /**
     * Referenced Customer-Account
     */
    "accountId": Long;

    /**
     * Is this active?
     */
    "active": boolean | null;

    /**
     * Referenced Article
     */
    "articleId": Long;

    /**
     * Referenced Article name
     */
    "articleName": string | null;

    /**
     * Article number.
     */
    readonly "articleNumber": string | null;

    /**
     * Label printing settings.
     */
    "customerPrintLabelSettings": ArticlePrintLabelSettings | null;

    /**
     * Default gross price.
     */
    "defaultGrossPrice": number | null;

    /**
     * Default net price.
     */
    "defaultNetPrice": number | null;

    /**
     * Deviating product description.
     */
    "deviatingArticleDescription": string | null;

    /**
     * Deviating product identifier (e.g. barcode).
     */
    "deviatingArticleIdentifier": string | null;

    /**
     * Deviating product name.
     */
    "deviatingArticleName": string | null;

    /**
     * Deviating product number.
     */
    "deviatingArticleNumber": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Is the product blocked for the customer?
     */
    "lockedForCustomer": boolean | null;

    /**
     * Price determination type.
     */
    "priceDetermination": ArticleCustomerPriceDetermination | null;

    /**
     * Customer prices.
     */
    readonly "productPrices": Array<ProductPrice> | null;

    /**
     * Should the deviating product description be used (e.g. in documents)?
     */
    "useDeviatingArticleDescription": boolean | null;

    /**
     * Should the deviating product identifier be used (e.g. when scanning)?
     */
    "useDeviatingArticleIdentifier": boolean | null;

    /**
     * Should the deviating product name be used (e.g. in documents)?
     */
    "useDeviatingArticleName": boolean | null;

    /**
     * Should the deviating product number be used (e.g. in documents)?
     */
    "useDeviatingArticleNumber": boolean | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum ArticleCustomerPriceDetermination {
    DEFAULT = 'DEFAULT',
    SPECIAL = 'SPECIAL',
    ONLY_DEFAULT_PRICE = 'ONLY_DEFAULT_PRICE'
}

export interface ArticleIdentifier {

    /**
     * Is this the default article identifier?
     */
    "defaultArticleIdentifier": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * identifier type
     */
    "name": string;

    /**
     * identifier
     */
    "value": string;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ArticleListing {

    /**
     * alternative name of this article
     */
    "alternativeName": ArticleListing$WithDefaults_String | null;

    /**
     * Categories this listing is assigned to.
     */
    "categoryRefs": Array<ApiObjectReference> | null;

    /**
     * custom data
     */
    "custom": EavArticleListing | null;

    /**
     * Lowest gross price of the last 30 days (user-defined input).
     */
    "customLowestPriceGross": number | null;

    /**
     * Lowest net price of the last 30 days (user-defined input).
     */
    "customLowestPriceNet": number | null;

    /**
     * description of this article
     */
    "description": ArticleListing$WithDefaults_String | null;

    /**
     * description custom data
     */
    "descriptionCustom": ArticleListing$CustomFieldWithDefaults | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * all (external) article numbers (SKU, EAN, ...)
     */
    "identifiers": ArticleListing$WithDefaults_List_ArticleIdentifier | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Should the article be listed?
     */
    "listed": boolean;

    /**
     * Current listing state.
     */
    readonly "listingState": ListingState | null;

    /**
     * Last listingState update.
     */
    readonly "listingStateChangeTime": ScriptingDateTime | null;

    /**
     * name of this article
     */
    "name": ArticleListing$WithDefaults_String | null;

    /**
     * Lowest gross price of the last 30 days (determined by the system).
     */
    readonly "proposedLowestPriceGross": number | null;

    /**
     * Lowest net price of the last 30 days (determined by the system).
     */
    readonly "proposedLowestPriceNet": number | null;

    /**
     * Sales channel.
     */
    get "salesChannelRef"(): ApiObjectReference;
    set "salesChannelRef"(value: (ApiObjectReference | Long));

    /**
     * is this product sellable without any quantity at the stock
     */
    "sellableWithoutStock": boolean;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ArticleListing$CustomFieldWithDefaults {

    /**
     * Default sales channel value.
     */
    readonly "defaultValue": EavArticleListingDescription | null;

    /**
     * Sales channel value.
     */
    "value": EavArticleListingDescription | null;
}

export interface ArticleListing$WithDefaults_List_ArticleIdentifier {

    /**
     * Default sales channel value.
     */
    readonly "defaultValue": Array<ArticleIdentifier> | null;

    /**
     * Sales channel value.
     */
    "value": Array<ArticleIdentifier> | null;
}

export interface ArticleListing$WithDefaults_String {

    /**
     * Default sales channel value.
     */
    readonly "defaultValue": string | null;

    /**
     * Sales channel value.
     */
    "value": string | null;
}

export const enum ArticlePickingType {
    ACCORDING_TO_TEMPLATE = 'ACCORDING_TO_TEMPLATE',
    PICKING_ALLOWED = 'PICKING_ALLOWED',
    PICKING_NOT_ALLOWED = 'PICKING_NOT_ALLOWED',
    ONLY_SINGLE_ORDER_PICKING_ALLOWED = 'ONLY_SINGLE_ORDER_PICKING_ALLOWED',
    ONLY_COLLECTIVE_ORDER_PICKING_ALLOWED = 'ONLY_COLLECTIVE_ORDER_PICKING_ALLOWED'
}

export const enum ArticlePriceBase {
    NET_PRICE = 'NET_PRICE',
    GROSS_PRICE = 'GROSS_PRICE'
}

export const enum ArticlePrintLabelCalculationMode {
    NO_LABEL = 'NO_LABEL',
    FIXED_AMOUNT = 'FIXED_AMOUNT',
    QUANTITY_TIMES_AMOUNT = 'QUANTITY_TIMES_AMOUNT',
    QUANTITY_PER_PACKAGING_UNIT = 'QUANTITY_PER_PACKAGING_UNIT',
    QUANTITY_TIMES_AMOUNT_AND_PACKAGING_QUANTITY = 'QUANTITY_TIMES_AMOUNT_AND_PACKAGING_QUANTITY'
}

export interface ArticlePrintLabelSettings {

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * Incoming goods: print quantity determination.
     */
    "incomingCalculationMode": ArticlePrintLabelCalculationMode | null;

    /**
     * Incoming goods: print quantity.
     */
    "incomingPrintQuantity": number | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Outgoing goods: print quantity determination.
     */
    "outgoingCalculationMode": ArticlePrintLabelCalculationMode | null;

    /**
     * Outgoing goods: print quantity.
     */
    "outgoingPrintQuantity": number | null;

    /**
     * Label report.
     */
    get "report"(): ApiObjectReference | null;
    set "report"(value: (ApiObjectReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum ArticleSerialExpiryDateType {
    NONE = 'NONE',
    BEST_BEFORE_DATE = 'BEST_BEFORE_DATE',
    EXPIRATION_DATE = 'EXPIRATION_DATE'
}

export interface ArticleSerialNumber {

    /**
     * Article.
     */
    get "articleRef"(): ApiObjectReference;
    set "articleRef"(value: (ApiObjectReference | Long));

    /**
     * Serial number custom field.
     */
    "custom": EavArticleserialnumber | null;

    /**
     * Expiry date.
     */
    "expiryDate": ScriptingDate | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * Ignore expiry date on stock booking
     */
    readonly "ignoreExpiryDateOnStockBooking": boolean | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * Serial number 1.
     */
    "serialNumber1": string;

    /**
     * Serial number 2.
     */
    "serialNumber2": string | null;

    /**
     * Unique Device Identifier (UDI)
     */
    "udi": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum ArticleSerialNumberLabelingType {
    MANUAL = 'MANUAL',
    AUTOMATIC_ON_SUPPLIER_ORDER = 'AUTOMATIC_ON_SUPPLIER_ORDER',
    AUTOMATIC_ON_SUPPLIER_DELIVERY = 'AUTOMATIC_ON_SUPPLIER_DELIVERY'
}

export const enum ArticleSerialType {
    NONE = 'NONE',
    SERIAL_NUMBER = 'SERIAL_NUMBER',
    LOT = 'LOT',
    BEST_BEFORE = 'BEST_BEFORE',
    DOUBLE_SERIAL_NUMBER = 'DOUBLE_SERIAL_NUMBER'
}

export interface ArticleStorage {

    /**
     * Product whose storage information is returned here.
     */
    "articleId": Long;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Minimum stock.
     */
    "minimumStock": number | null;

    /**
     * Ordered quantity.
     */
    readonly "orderedQuantity": number | null;

    /**
     * Predefined storage bins.
     */
    "presetStorageBinRefs": Array<StorageBinRef> | null;

    /**
     * Current quantity in fabrication.
     */
    readonly "quantityInFabrication": number | null;

    /**
     * Current quantity in picking.
     */
    readonly "quantityInPicking": number | null;

    /**
     * Stock in the storage.
     */
    readonly "quantityInStock": number | null;

    /**
     * Reorder level.
     */
    "reorderPoint": number | null;

    /**
     * Replenish from.
     */
    "replenishmentFrom": number | null;

    /**
     * Replenish to.
     */
    "replenishmentOn": number | null;

    /**
     * Reserved quantity.
     */
    readonly "reservedQuantity": number | null;

    /**
     * Available quantity in the storage according to the configured availability determination.
     */
    readonly "stockAvailable": number | null;

    /**
     * Picking remark.
     */
    "storageInfo": string | null;

    /**
     * Storage location.
     */
    "storageLocation": string | null;

    /**
     * Storage whose information is returned here.
     */
    get "storageRef"(): ApiObjectReference;
    set "storageRef"(value: (ApiObjectReference | Long));

    /**
     * Target stock.
     */
    "targetStock": number | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Current "virtual" stock (if larger containers were dissolved into this one).
     */
    readonly "virtualStockAmount": number | null;

    /**
     * Current "virtual" available quantity (if larger containers were dissolved into this one).
     */
    readonly "virtualStockAvailable": number | null;

    /**
     * Does this storage use storage bins?
     */
    readonly "withStorageBins": boolean;
}

export interface ArticleSupplier {

    /**
     * Account display name.
     */
    readonly "accountDisplayName": string | null;

    /**
     * Referenced Supplier-Account
     */
    "accountId": Long;

    /**
     * Is this active?
     */
    "active": boolean;

    /**
     * Referenced Article
     */
    "articleId": Long;

    /**
     * Referenced Article name
     */
    "articleName": string | null;

    /**
     * Article number.
     */
    readonly "articleNumber": string | null;

    /**
     * Default gross price.
     */
    "defaultGrossPrice": number | null;

    /**
     * Default net price.
     */
    "defaultNetPrice": number | null;

    /**
     * Delivery time in (working) days.
     */
    "deliveryTime": number | null;

    /**
     * Discount group.
     */
    get "discountGroupRef"(): ApiObjectReference | null;
    set "discountGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Indicates whether drop shipping is allowed.
     */
    "dropShippingAllowed": boolean | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Main supplier.
     */
    "mainSupplier": boolean;

    /**
     * Minimum order quantity.
     */
    "minimumOrderQuantity": number | null;

    /**
     * Should assemblies be ordered on a component basis?
     */
    "orderOnComponentBase": boolean;

    /**
     * Order unit type.
     */
    get "orderUnit"(): UnitTypeReference | null;
    set "orderUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * Packaging unit.
     */
    "packagingUnit": number | null;

    /**
     * Supplier prices.
     */
    readonly "productPrices": Array<ProductPrice> | null;

    /**
     * Unit type.
     */
    get "productUnit"(): UnitTypeReference | null;
    set "productUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * Purchase unit.
     */
    "purchaseUnit": number | null;

    /**
     * Deviating product description.
     */
    "supplierArticleDescription": string | null;

    /**
     * Deviating product identifier (e.g. barcode).
     */
    "supplierArticleIdentifier": string | null;

    /**
     * Deviating product name.
     */
    "supplierArticleName": string | null;

    /**
     * Deviating product number.
     */
    "supplierArticleNumber": string | null;

    /**
     * Label printing settings.
     */
    "supplierPrintLabelSettings": ArticlePrintLabelSettings | null;

    /**
     * Supplier reorder level.
     */
    "supplierReportingStock": number | null;

    /**
     * Tax schema used for purchases from this supplier instead of the article's tax schema
     */
    get "taxSchemaRef"(): ApiObjectReference | null;
    set "taxSchemaRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Should the deviating product description be used (e.g. in documents)?
     */
    "useSupplierArticleDescription": boolean;

    /**
     * Should the deviating product identifier be used (e.g. when scanning)?
     */
    "useSupplierArticleIdentifier": boolean;

    /**
     * Should the deviating product name be used (e.g. in documents)?
     */
    "useSupplierArticleName": boolean;

    /**
     * Should the deviating product number be used (e.g. in documents)?
     */
    "useSupplierArticleNumber": boolean;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface AssemblyComponentReturnLine {

    /**
     * Bookings for the component.
     */
    "bookings": Array<RequestDocumentLineBooking> | null;

    /**
     * Returned quantity.
     */
    "quantity": number;

    /**
     * Return cause identifier.
     */
    "returnCauseId": Long | null;

    /**
     * Component identifier in the assembly source line.
     */
    "sourceComponentId": Long;

    /**
     * Assembly source line identifier.
     */
    "sourceLineId": Long;
}

export interface Asset {

    /**
     * Additional address.
     */
    get "accountAddressRef"(): ApiObjectReference | null;
    set "accountAddressRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Asset holder.
     */
    get "accountRef"(): ApiObjectReference | null;
    set "accountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * active
     */
    readonly "active": boolean | null;

    /**
     * Article.
     */
    get "articleRef"(): ApiObjectReference | null;
    set "articleRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Billing address.
     */
    get "billingAddressRef"(): ApiObjectReference | null;
    set "billingAddressRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Associated assets.
     */
    readonly "childAssetRefs": Array<ApiObjectReference> | null;

    /**
     * Contract.
     */
    get "contractRef"(): ApiObjectReference | null;
    set "contractRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Asset custom fields.
     */
    "custom": EavAsset | null;

    /**
     * Freely enterable serial number or best-before date.
     */
    "freeSerialNumber": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Asset label.
     */
    "label": string | null;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * Asset number.
     */
    "number": string | null;

    /**
     * Parent asset.
     */
    get "parentAssetRef"(): ApiObjectReference | null;
    set "parentAssetRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Serial number.
     */
    "serialNumber": ArticleSerialNumber | null;

    /**
     * Asset tags.
     */
    "tags": Array<TagDto> | null;

    /**
     * Asset type.
     */
    get "typeRef"(): ApiObjectReference;
    set "typeRef"(value: (ApiObjectReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Warranty end.
     */
    "warrantyEndDate": ScriptingDate | null;

    /**
     * Warranty start.
     */
    "warrantyStartDate": ScriptingDate | null;
}

export const enum AssetCreateOnDocumentCategory {
    CUSTOMER_DELIVERY = 'CUSTOMER_DELIVERY',
    CUSTOMER_INVOICE = 'CUSTOMER_INVOICE'
}

export interface AssetType {

    /**
     * Is this active?
     */
    readonly "active": boolean | null;

    /**
     * Forms (additional field groups) that can be filled in tasks for assets of this type
     */
    "formRefs": Array<ApiObjectReference> | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label.
     */
    "label": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum BankPaymentType {
    MONEY_TRANSFER = 'MONEY_TRANSFER',
    REALTIME_MONEY_TRANSFER = 'REALTIME_MONEY_TRANSFER',
    SEPA_CORE_DIRECT_DEBIT = 'SEPA_CORE_DIRECT_DEBIT',
    SEPA_B2B_DIRECT_DEBIT = 'SEPA_B2B_DIRECT_DEBIT',
    CLEARING = 'CLEARING',
    CLEARING_WITH_PREDECESSOR_DOCUMENT = 'CLEARING_WITH_PREDECESSOR_DOCUMENT',
    FACTORING = 'FACTORING',
    OTHER = 'OTHER'
}

/**
 * Information for use within an import run
 */
export interface BatchScriptingContext$BatchScriptImportSession {
}

export const enum BillingType {
    GROSS = 'GROSS',
    NET = 'NET'
}

export interface BulkTransferRequestApi {

    /**
     * Should a report be created after the transfer?
     */
    "createReportAfterTransfer": boolean | null;

    /**
     * Contains the instructions for the transfers.
     */
    "stockTransfers": Array<StockTransferApi> | null;
}

export interface BulkTransferResult {

    /**
     * Booking date.
     */
    "date": ScriptingDate | null;

    /**
     * When the report was requested in the request, the identifier from the DMS is returned here.
     */
    "reportId": Long | null;

    /**
     * Storage bin stocks changed by the stock booking.
     */
    "stocks": Array<StockTransferResult> | null;
}

export interface BundleSchema {

    /**
     * Schema base unit.
     */
    get "baseTypeRef"(): UnitTypeReference;
    set "baseTypeRef"(value: (UnitTypeReference | Long));

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Name.
     */
    "label": string;

    /**
     * Product this schema belongs to.
     */
    readonly "productId": Long | null;

    /**
     * Conversions for the associated product articles.
     */
    "ratios": Array<BundleUnitTypeRatio> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface BundleUnitTypeRatio {

    /**
     * Unit type.
     */
    get "baseUnitTypeRef"(): UnitTypeReference;
    set "baseUnitTypeRef"(value: (UnitTypeReference | Long));

    /**
     * Factor.
     */
    "factor": number;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Relation unit type.
     */
    get "relationUnitTypeRef"(): UnitTypeReference;
    set "relationUnitTypeRef"(value: (UnitTypeReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum BusinessRelationType {
    B2B = 'B2B',
    B2C = 'B2C',
    B2G = 'B2G'
}

export const enum BuyerReferenceOrigin {
    FROM_BILLING_ADDRESS = 'FROM_BILLING_ADDRESS',
    FROM_DEFAULT_ADDRESS = 'FROM_DEFAULT_ADDRESS',
    USER_DEFINED = 'USER_DEFINED'
}

export const enum CalculateFreightChargesFromType {
    CHARGES_FROM_ORDER = 'CHARGES_FROM_ORDER',
    RECALCULATE = 'RECALCULATE'
}

export const enum CalculateFreightChargesWithType {
    EVERY_SHIPPING = 'EVERY_SHIPPING',
    FIRST_SHIPPING = 'FIRST_SHIPPING'
}

export const enum CalculationMode {
    HORIZONTAL = 'HORIZONTAL',
    VERTICAL = 'VERTICAL'
}

export const enum CalculationModeOrigin {
    FROM_BILLING_ADDRESS = 'FROM_BILLING_ADDRESS',
    FROM_DEFAULT_ADDRESS = 'FROM_DEFAULT_ADDRESS',
    FROM_ACCOUNT = 'FROM_ACCOUNT',
    FROM_SALES_CHANNEL = 'FROM_SALES_CHANNEL',
    FROM_DOCUMENT_PARAMS = 'FROM_DOCUMENT_PARAMS',
    USER_DEFINED = 'USER_DEFINED'
}

export const enum CallOffContractState {
    OPEN = 'OPEN',
    FULFILLED = 'FULFILLED',
    EXPIRED = 'EXPIRED',
    CLOSED = 'CLOSED'
}

export const enum CashJournalWithdrawalMode {
    FULL = 'FULL',
    BALANCE = 'BALANCE',
    MANUAL = 'MANUAL',
    NONE = 'NONE'
}

export interface CommissionAssignment {

    /**
     * Account.
     */
    get "accountRef"(): ApiObjectReference | null;
    set "accountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Article commission applies to the sales agent even if the customer has no relation to this sales agent
     */
    "appliesWithoutSalesAgentRelation": boolean | null;

    /**
     * Article.
     */
    get "articleRef"(): ApiObjectReference | null;
    set "articleRef"(value: (ApiObjectReference | Long) | null);

    /**
     * User comment
     */
    "comment": string | null;

    /**
     * Basis of a percentage commission: net line value after or before the document discount
     */
    "commissionBasis": CommissionBasis | null;

    /**
     * Commission Value
     */
    "commissionValue": number | null;

    /**
     * Commission Value type
     */
    "commissionValueType": ValueType | null;

    /**
     * Description
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Product Group
     */
    get "productGroupRef"(): ApiObjectReference | null;
    set "productGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Qualifier
     */
    "qualifier": CommissionQualifier | null;

    /**
     * Sales Agent
     */
    get "salesAgentAccountRef"(): ApiObjectReference | null;
    set "salesAgentAccountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Valid From
     */
    "validFrom": ScriptingDate | null;

    /**
     * Valid Until
     */
    "validUntil": ScriptingDate | null;

    /**
     * the currency-code IsoAlpha3
     */
    "valueCurrencyCode": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum CommissionBasis {
    NET_AFTER_DOCUMENT_DISCOUNT = 'NET_AFTER_DOCUMENT_DISCOUNT',
    NET_BEFORE_DOCUMENT_DISCOUNT = 'NET_BEFORE_DOCUMENT_DISCOUNT'
}

export const enum CommissionQualifier {
    SALES = 'SALES'
}

export const enum CommissionSettlementVariant {
    SETTLEMENT = 'SETTLEMENT',
    STATEMENT = 'STATEMENT'
}

export const enum CommonUserType {
    REGULAR = 'REGULAR',
    SUPPORT = 'SUPPORT',
    SYSTEM = 'SYSTEM',
    LIMITED_WMS = 'LIMITED_WMS',
    LIMITED_POS = 'LIMITED_POS',
    LIMITED_DASHBOARD = 'LIMITED_DASHBOARD',
    LIMITED_AGENT = 'LIMITED_AGENT',
    LIMITED_TECHNICIAN = 'LIMITED_TECHNICIAN',
    APP_BUILTIN_USER = 'APP_BUILTIN_USER',
    LEGACY_DATA = 'LEGACY_DATA'
}

export interface Contact {

    /**
     * Custom field.
     */
    "custom": EavContact | null;

    /**
     * Is default contact?
     */
    "defaultContact": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Contact label
     */
    "ctLabel": string | null;

    /**
     * Contact type
     */
    "ctType": ContactTypeType | null;

    /**
     * Type identifier
     */
    "ctId": Long | null;

    /**
     * A Value
     */
    "value": string;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum ContactTypeType {
    PHONE = 'PHONE',
    SOCIAL = 'SOCIAL',
    EMAIL = 'EMAIL',
    FAX = 'FAX',
    SKYPE = 'SKYPE',
    MS_TEAMS = 'MS_TEAMS',
    CUSTOM = 'CUSTOM',
    MOBILE = 'MOBILE'
}

export const enum CostDistributionMethod {
    VALUE = 'VALUE',
    WEIGHT = 'WEIGHT',
    VOLUME = 'VOLUME',
    QUANTITY = 'QUANTITY'
}

export interface CountryReference {

    /**
     * Country identifier.
     */
    "id": Long | null;

    /**
     * Country ISO Alpha-2 code.
     */
    "isoAlpha2": string | null;

    /**
     * Country ISO Alpha-3 code.
     */
    "isoAlpha3": string | null;

    /**
     * Country label.
     */
    readonly "label": string | null;
}

/**
 * Details for creating a new document
 */
export interface CreateNewDocumentRequest {

    /**
     * Use the default document type of the category
     */
    "defaultDocumentTypeByCategory": EDocumentCategory | null;

    /**
     * Details of the document
     */
    "document": RequestDocument | null;

    /**
     * Document type
     */
    "documentTypeLabel": string | null;

    /**
     * Marks the document as externally created (externally created document)
     */
    "externallyCreated": boolean;

    /**
     * Additional parameters
     */
    "parameters": Array<AdditionalParameter> | null;
}

export interface CrmActivity {

    /**
     * Contact person.
     */
    get "accountPersonRef"(): ApiObjectReference | null;
    set "accountPersonRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Which address this activity belongs to.
     */
    get "accountRef"(): ApiObjectReference | null;
    set "accountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Is this billable?
     */
    readonly "billable": boolean | null;

    /**
     * Discount for the billing.
     */
    "billingDiscount": number | null;

    /**
     * Billing document line.
     */
    readonly "billingDocumentLineRef": ApiObjectReference | null;

    /**
     * Activity billing type.
     */
    "billingType": CrmActivityBillingType | null;

    /**
     * Activity content.
     */
    "comment": string | null;

    /**
     * Which CRM object this activity belongs to.
     */
    "crmParent": CrmObjectRef | null;

    /**
     * CRM activity custom fields.
     */
    "custom": EavCrmactivity | null;

    /**
     * Activity duration in seconds.
     */
    "durationInSeconds": number | null;

    /**
     * Actual duration.
     */
    "durationToBillInSeconds": number | null;

    /**
     * Is the activity an email?
     */
    readonly "email": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Was the activity billed internally?
     */
    readonly "internalBilled": boolean | null;

    /**
     * Notes.
     */
    "notes": string | null;

    /**
     * Planned duration.
     */
    "plannedDurationInSeconds": number | null;

    /**
     * Planned start time.
     */
    "plannedStartDateTime": ScriptingDateTime | null;

    /**
     * Is the activity published?
     */
    "published": boolean;

    /**
     * Actual start time.
     */
    "startDateTime": ScriptingDateTime | null;

    /**
     * Is this a system activity?
     */
    readonly "system": boolean | null;

    /**
     * Activity type.
     */
    "type": CrmActivityType;

    /**
     * Which user this activity belongs to; when NULL it is a system activity.
     */
    get "userRef"(): ApiObjectReference | null;
    set "userRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum CrmActivityBillingType {
    LIKE_TASK = 'LIKE_TASK',
    UNCLEAR = 'UNCLEAR',
    CUSTOMER = 'CUSTOMER',
    INTERNAL = 'INTERNAL',
    PLANNED = 'PLANNED'
}

export interface CrmActivityOffHours {

    /**
     * Day of the week the off-hours apply to.
     */
    "dayOfWeek": DayOfWeek | null;

    /**
     * Start time of the off-hours.
     */
    "from": VTime | null;

    /**
     * End time of the off-hours.
     */
    "to": VTime | null;
}

export interface CrmActivityType {

    /**
     * Is this active?
     */
    readonly "active": boolean | null;

    /**
     * Is this billable?
     */
    "billable": boolean | null;

    /**
     * May the activity be published?
     */
    "canBePublished": boolean | null;

    /**
     * Default billing type.
     */
    "defaultBillingType": CrmActivityBillingType | null;

    /**
     * Is this the default for comments?
     */
    "defaultForComments": boolean | null;

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Text for the activity type that is entered in the editor.
     */
    "descriptionTemplate": string | null;

    /**
     * Is this for "archive email"?
     */
    "emailArchiving": boolean | null;

    /**
     * Is this for "edit email"?
     */
    "emailProcessing": boolean | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label.
     */
    "label": string;

    /**
     * Off-hours per day of the week in which a surcharge applies. At most one entry per day.
     */
    "offHours": Array<CrmActivityOffHours> | null;

    /**
     * Possible types where this activity type can be used.
     */
    "possibleUsingTypes": Array<PossibleUsingType> | null;

    /**
     * Sort order.
     */
    "sortOrder": number | null;

    /**
     * Is the billing split when the activity overlaps with surcharge periods?
     */
    "splitBillingOnOverlap": boolean | null;

    /**
     * Is a surcharge applied on public holidays?
     */
    "surchargeOnHoliday": boolean | null;

    /**
     * Is a surcharge applied on Saturdays?
     */
    "surchargeOnSaturday": boolean | null;

    /**
     * Is a surcharge applied on Sundays?
     */
    "surchargeOnSunday": boolean | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface CrmChecklistItem {

    /**
     * Is the item "checked"?
     */
    "checked": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Checklist item text.
     */
    "memo": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface CrmDeal {

    /**
     * Address the task belongs to.
     */
    get "accountRef"(): ApiObjectReference | null;
    set "accountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Additional contractor participants.
     */
    "additionalParticipantsOfContractor": Array<CrmParticipant> | null;

    /**
     * Additional client participants.
     */
    "additionalParticipantsOfCustomer": Array<CrmParticipant> | null;

    /**
     * Assigned by.
     */
    get "assignedByUserRef"(): ApiObjectReference | null;
    set "assignedByUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * To be done by the user group (assigned user group).
     */
    get "assignedGroupRef"(): ApiObjectReference | null;
    set "assignedGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * To be done by the user (assigned user).
     */
    get "assignedUserRef"(): ApiObjectReference | null;
    set "assignedUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Chance (in percent).
     */
    "chance": number | null;

    /**
     * Child CRM objects.
     */
    "childRefs": Array<CrmObjectRef> | null;

    /**
     * Closing reason.
     */
    get "closingReasonRef"(): ApiObjectReference | null;
    set "closingReasonRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Closing type.
     */
    "closingType": CrmDealClosingType | null;

    /**
     * Contract.
     */
    "contractRefs": Array<DocumentRef> | null;

    /**
     * CRM deal custom fields.
     */
    "customField": EavCrmdeal | null;

    /**
     * Note or description.
     */
    "description": string | null;

    /**
     * Free or detailed closing reason.
     */
    "detailedClosingReason": string | null;

    /**
     * Health status.
     */
    get "healthRef"(): ApiObjectReference | null;
    set "healthRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Task title.
     */
    "label": string | null;

    /**
     * Responsible user.
     */
    get "mainResponsibleGroupRef"(): ApiObjectReference | null;
    set "mainResponsibleGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Responsible user.
     */
    get "mainResponsibleUserRef"(): ApiObjectReference | null;
    set "mainResponsibleUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Next planned contact.
     */
    "nextPlannedContactDate": ScriptingDateTime | null;

    /**
     * Notes.
     */
    "notes": string | null;

    /**
     * Task number.
     */
    readonly "number": string | null;

    /**
     * Observers.
     */
    "observerRefs": Array<ApiObjectReference> | null;

    /**
     * Parent CRM objects.
     */
    "parentRefs": Array<CrmObjectRef> | null;

    /**
     * Planned closing date.
     */
    "plannedClosingDate": ScriptingDate | null;

    /**
     * Planned investment amount.
     */
    "plannedInvestmentSum": number | null;

    /**
     * Planned performance date.
     */
    "plannedPerformanceDate": ScriptingDate | null;

    /**
     * Task priority.
     */
    get "priorityRef"(): ApiObjectReference;
    set "priorityRef"(value: (ApiObjectReference | Long));

    /**
     * Is this in workflow processing?
     */
    readonly "processedByWorkflow": boolean | null;

    /**
     * Main responsible customer contact person.
     */
    get "responsibleCustomerPersonRef"(): ApiObjectReference | null;
    set "responsibleCustomerPersonRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Sales agent information.
     */
    get "salesAgentAccountRef"(): ApiObjectReference | null;
    set "salesAgentAccountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Sales documents.
     */
    "salesDocumentRefs": Array<DocumentRef> | null;

    /**
     * Task status.
     */
    get "stateRef"(): ApiObjectReference | null;
    set "stateRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Tags
     */
    "tags": Array<TagDto> | null;

    /**
     * Topic.
     */
    get "topicRef"(): ApiObjectReference;
    set "topicRef"(value: (ApiObjectReference | Long));

    /**
     * Task type.
     */
    get "typeRef"(): ApiObjectReference;
    set "typeRef"(value: (ApiObjectReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum CrmDealClosingType {
    POSITIVE = 'POSITIVE',
    NEGATIVE = 'NEGATIVE'
}

export interface CrmDealTopic {

    /**
     * Active.
     */
    readonly "active": boolean | null;

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label.
     */
    "label": string;

    /**
     * Sort order.
     */
    "sortOrder": number | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface CrmObjectRef {

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Unique identifier.
     */
    "id": Long;

    /**
     * Label.
     */
    "label": string | null;

    /**
     * Number.
     */
    "number": string | null;

    /**
     * Status.
     */
    "state": CrmState | null;

    /**
     * Sub-Type
     */
    "subType": CrmSubType | null;

    /**
     * CRM type.
     */
    "type": CrmType;
}

export interface CrmParticipant {

    /**
     * Contact person.
     */
    get "accountPersonRef"(): ApiObjectReference;
    set "accountPersonRef"(value: (ApiObjectReference | Long));

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface CrmPriority {

    /**
     * Priority type.
     */
    "crmPriorityType": CrmPriorityType;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label.
     */
    "label": string;

    /**
     * portalEnum for this priority
     */
    get "portalEnumRef"(): ApiCreatableReference | null;
    set "portalEnumRef"(value: (ApiCreatableReference | Long) | null);

    /**
     * Sort order.
     */
    "sortOrder": number | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum CrmPriorityType {
    CRITICAL = 'CRITICAL',
    NORMAL = 'NORMAL',
    LOW = 'LOW'
}

export interface CrmProject {

    /**
     * Address the task belongs to.
     */
    get "accountRef"(): ApiObjectReference | null;
    set "accountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Actual project period (from).
     */
    "actualProjectPeriodFrom": ScriptingDate | null;

    /**
     * Actual project period (to).
     */
    "actualProjectPeriodTo": ScriptingDate | null;

    /**
     * Additional contractor participants.
     */
    "additionalParticipantsOfContractor": Array<CrmParticipant> | null;

    /**
     * Additional client participants.
     */
    "additionalParticipantsOfCustomer": Array<CrmParticipant> | null;

    /**
     * Billed times in seconds.
     */
    readonly "billedTimes": number | null;

    /**
     * Checklist: memo and checked.
     */
    "checklist": Array<CrmChecklistItem> | null;

    /**
     * Child CRM objects.
     */
    "childRefs": Array<CrmObjectRef> | null;

    /**
     * Contract conclusion date.
     */
    "contractConclusionDate": ScriptingDate | null;

    /**
     * Contract.
     */
    "contractRefs": Array<DocumentRef> | null;

    /**
     * CRM project custom fields.
     */
    "customField": EavCrmproject | null;

    /**
     * Note or description.
     */
    "description": string | null;

    /**
     * Total commissioned time in seconds.
     */
    "effortCommissioned": number | null;

    /**
     * Total effort estimation in seconds.
     */
    "effortEstimation": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Task title.
     */
    "label": string | null;

    /**
     * Notes.
     */
    "notes": string | null;

    /**
     * Task number.
     */
    readonly "number": string | null;

    /**
     * Observers.
     */
    "observerRefs": Array<ApiObjectReference> | null;

    /**
     * Parent CRM objects.
     */
    "parentRefs": Array<CrmObjectRef> | null;

    /**
     * Phase
     */
    get "phaseRef"(): ApiObjectReference | null;
    set "phaseRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Planned project period (from).
     */
    "plannedProjectPeriodFrom": ScriptingDate | null;

    /**
     * Planned project period (to).
     */
    "plannedProjectPeriodTo": ScriptingDate | null;

    /**
     * Task priority.
     */
    get "priorityRef"(): ApiObjectReference;
    set "priorityRef"(value: (ApiObjectReference | Long));

    /**
     * Is this in workflow processing?
     */
    readonly "processedByWorkflow": boolean | null;

    /**
     * Contractor project manager.
     */
    "projectManagerOfContractor": CrmParticipant | null;

    /**
     * Client project manager.
     */
    "projectManagerOfCustomer": CrmParticipant | null;

    /**
     * Purchase documents.
     */
    "purchaseDocumentRefs": Array<DocumentRef> | null;

    /**
     * Recorded times in seconds.
     */
    readonly "recordedTimes": number | null;

    /**
     * Sales documents.
     */
    "salesDocumentRefs": Array<DocumentRef> | null;

    /**
     * Task status.
     */
    get "stateRef"(): ApiObjectReference | null;
    set "stateRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Tags
     */
    "tags": Array<TagDto> | null;

    /**
     * Task type.
     */
    get "typeRef"(): ApiObjectReference;
    set "typeRef"(value: (ApiObjectReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface CrmReference {

    /**
     * Reference.
     */
    get "reference"(): ApiObjectReference;
    set "reference"(value: (ApiObjectReference | Long));

    /**
     * Reference type.
     */
    "referenceType": CrmReferenceType;
}

export const enum CrmReferenceType {
    ARTICLE = 'ARTICLE',
    DOCUMENT_LINE = 'DOCUMENT_LINE',
    OPEN_ITEM = 'OPEN_ITEM',
    ASSET = 'ASSET'
}

export interface CrmReminder {

    /**
     * Is this a critical reminder?
     */
    "critical": boolean | null;

    /**
     * CRM object identifier.
     */
    "crmId": Long;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Note on the reminder.
     */
    "note": string | null;

    /**
     * Reminder time.
     */
    "remindAt": ScriptingDateTime;

    /**
     * Who is to be reminded?
     */
    get "userRef"(): ApiObjectReference;
    set "userRef"(value: (ApiObjectReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface CrmState {

    /**
     * active
     */
    readonly "active": boolean | null;

    /**
     * Type this state belongs to.
     */
    "crmSubTypes": Array<CrmSubType> | null;

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Is this an end state?
     */
    "finishState": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label.
     */
    "label": string;

    /**
     * A comment is required on a negative closing.
     */
    "needsCommentOnNegativeFinish": boolean;

    /**
     * A comment is required on a positive closing.
     */
    "needsCommentOnPositiveFinish": boolean;

    /**
     * portalEnum for this state
     */
    get "portalEnumRef"(): ApiCreatableReference | null;
    set "portalEnumRef"(value: (ApiCreatableReference | Long) | null);

    /**
     * Is this a "ready for billing" state?
     */
    "readyToBill": boolean;

    /**
     * Sort order.
     */
    "sortOrder": number | null;

    /**
     * Is this a start state?
     */
    "startState": boolean;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface CrmSubType {

    /**
     * Active.
     */
    readonly "active": boolean | null;

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Forms (additional field groups) that can be filled in tasks of this type; only allowed for task types
     */
    "formRefs": Array<ApiObjectReference> | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label.
     */
    "label": string;

    /**
     * Sort order.
     */
    "sortOrder": number | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * may tasks of this sub-type book material?
     */
    "withMaterialBooking": boolean;
}

export interface CrmTask {

    /**
     * Address the task belongs to.
     */
    get "accountRef"(): ApiObjectReference | null;
    set "accountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Additional contractor participants.
     */
    "additionalParticipantsOfContractor": Array<CrmTaskParticipant> | null;

    /**
     * Additional client participants.
     */
    "additionalParticipantsOfCustomer": Array<CrmTaskParticipant> | null;

    /**
     * Optional appointment (date and time) for the task
     */
    "appointmentDateTime": ScriptingDateTime | null;

    /**
     * Assets the task refers to
     */
    "assetRefs": Array<ApiObjectReference> | null;

    /**
     * Assigned by.
     */
    get "assignedByUserRef"(): ApiObjectReference | null;
    set "assignedByUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * To be done by the user group (assigned user group).
     */
    get "assignedGroupRef"(): ApiObjectReference | null;
    set "assignedGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * To be done by the participant (contact person).
     */
    get "assignedParticipantRef"(): ApiObjectReference | null;
    set "assignedParticipantRef"(value: (ApiObjectReference | Long) | null);

    /**
     * To be done by the user (assigned user).
     */
    get "assignedUserRef"(): ApiObjectReference | null;
    set "assignedUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Billings.
     */
    "billingDocumentRefs": Array<DocumentRef> | null;

    /**
     * Billing rule.
     */
    "billingRule": CrmTaskBillingRule;

    /**
     * Billing type.
     */
    "billingType": CrmTaskBillingType;

    /**
     * Blocked by these tasks.
     */
    "blockedByTaskRefs": Array<ApiObjectReference> | null;

    /**
     * Blocks these tasks.
     */
    "blocksTaskRefs": Array<ApiObjectReference> | null;

    /**
     * Checklist: memo and checked.
     */
    "checklist": Array<CrmChecklistItem> | null;

    /**
     * Child CRM objects.
     */
    "childRefs": Array<CrmObjectRef> | null;

    /**
     * Contract.
     */
    "contractRefs": Array<DocumentRef> | null;

    /**
     * CRM task custom fields.
     */
    "customField": EavCrmtask | null;

    /**
     * Customer offer.
     */
    "customerOfferRef": DocumentRef | null;

    /**
     * Customer order.
     */
    "customerOrderRef": DocumentRef | null;

    /**
     * Note or description.
     */
    "description": string | null;

    /**
     * To be done.
     */
    "dueDateTime": ScriptingDateTime | null;

    /**
     * Duplicated by these tasks.
     */
    "duplicatedByTaskRefs": Array<ApiObjectReference> | null;

    /**
     * Duplicated tasks.
     */
    "duplicatesTaskRefs": Array<ApiObjectReference> | null;

    /**
     * Commissioned time in seconds.
     */
    "effortCommissioned": number | null;

    /**
     * Effort estimation in seconds.
     */
    "effortEstimation": number | null;

    /**
     * Billed times in seconds (external).
     */
    readonly "externalBilledTimes": number | null;

    /**
     * Recorded times in seconds (external).
     */
    readonly "externalRecordedTimes": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Billed times in seconds (internal).
     */
    readonly "internalBilledTimes": number | null;

    /**
     * Recorded times in seconds (internal).
     */
    readonly "internalRecordedTimes": number | null;

    /**
     * Kanban sort order.
     */
    "kanbanSortOrder": number | null;

    /**
     * Task title.
     */
    "label": string;

    /**
     * Responsible user.
     */
    get "mainResponsibleGroupRef"(): ApiObjectReference | null;
    set "mainResponsibleGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Responsible participant (contact person).
     */
    get "mainResponsibleParticipantRef"(): ApiObjectReference | null;
    set "mainResponsibleParticipantRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Responsible user.
     */
    get "mainResponsibleUserRef"(): ApiObjectReference | null;
    set "mainResponsibleUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * target Storage for material pickup
     */
    get "materialTargetStorageRef"(): ApiObjectReference | null;
    set "materialTargetStorageRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Notes.
     */
    "notes": string | null;

    /**
     * Task number.
     */
    readonly "number": string | null;

    /**
     * Observers.
     */
    "observerRefs": Array<ApiObjectReference> | null;

    /**
     * Parent CRM objects.
     */
    "parentRefs": Array<CrmObjectRef> | null;

    /**
     * Task priority.
     */
    get "priorityRef"(): ApiObjectReference;
    set "priorityRef"(value: (ApiObjectReference | Long));

    /**
     * Is this in workflow processing?
     */
    readonly "processedByWorkflow": boolean | null;

    /**
     * Progress in percent.
     */
    "progress": number | null;

    /**
     * Should the task be published?
     */
    "publish": boolean | null;

    /**
     * Purchase documents.
     */
    "purchaseDocumentRefs": Array<DocumentRef> | null;

    /**
     * References.
     */
    "references": Array<CrmReference> | null;

    /**
     * Related to these tasks.
     */
    "relatedToTaskRefs": Array<ApiObjectReference> | null;

    /**
     * Reminders.
     */
    "reminders": Array<CrmReminder> | null;

    /**
     * Main responsible customer contact person.
     */
    get "responsibleCustomerPersonRef"(): ApiObjectReference | null;
    set "responsibleCustomerPersonRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Sales documents.
     */
    "salesDocumentRefs": Array<DocumentRef> | null;

    /**
     * Task status.
     */
    get "stateRef"(): ApiObjectReference | null;
    set "stateRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Tags
     */
    "tags": Array<TagDto> | null;

    /**
     * task lines
     */
    "taskLines": Array<CrmTaskLine> | null;

    /**
     * To be done from.
     */
    "toBeDoneStartingFrom": ScriptingDateTime | null;

    /**
     * Task type.
     */
    get "typeRef"(): ApiObjectReference;
    set "typeRef"(value: (ApiObjectReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum CrmTaskBillingRule {
    ONLY_COMPLETE = 'ONLY_COMPLETE',
    ONLY_BILL_WITH_PARENT_TASK = 'ONLY_BILL_WITH_PARENT_TASK',
    ALLOW_ACTIVITIES_INDIVIDUALLY = 'ALLOW_ACTIVITIES_INDIVIDUALLY'
}

export const enum CrmTaskBillingType {
    UNCLEAR = 'UNCLEAR',
    CUSTOMER = 'CUSTOMER',
    INTERNAL = 'INTERNAL'
}

export interface CrmTaskForm {

    /**
     * Asset of the task the form refers to; empty for forms of the task itself
     */
    get "assetRef"(): ApiObjectReference | null;
    set "assetRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Task the form belongs to
     */
    get "crmTaskRef"(): ApiObjectReference;
    set "crmTaskRef"(value: (ApiObjectReference | Long));

    /**
     * Values of the form, stored below the key of the form template
     */
    "customField": EavCrmtaskform | null;

    /**
     * Form template (additional field group)
     */
    get "formRef"(): ApiObjectReference;
    set "formRef"(value: (ApiObjectReference | Long));

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Sort order within the task
     */
    "sortOrder": number | null;

    /**
     * State of the form
     */
    "state": CrmTaskFormState | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum CrmTaskFormState {
    CREATED = 'CREATED',
    IN_PROGRESS = 'IN_PROGRESS',
    DONE = 'DONE'
}

export interface CrmTaskLine {

    /**
     * article reference
     */
    get "articleRef"(): ApiObjectReference | null;
    set "articleRef"(value: (ApiObjectReference | Long) | null);

    /**
     * billingtype of the line
     */
    "billingType": CrmTaskLineBillingType | null;

    /**
     * material availability options
     */
    "commissionType": CrmTaskLineCommissionType | null;

    /**
     * description
     */
    "description": string | null;

    /**
     * document-line reference
     */
    readonly "documentLineRef": ApiObjectReference | null;

    /**
     * material handed over?
     */
    readonly "handedOver": boolean | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * label
     */
    "label": string;

    /**
     * picklist-line reference
     */
    readonly "picklistLineRef": ApiObjectReference | null;

    /**
     * position number
     */
    "position": number | null;

    /**
     * Position type of the line.
     */
    "positionType": CrmTaskPositionType;

    /**
     * price
     */
    "price": number | null;

    /**
     * price modifiers of this line
     */
    "priceModifiers": Array<CrmTaskPriceModifier> | null;

    /**
     * quantity
     */
    "quantity": number | null;

    /**
     * reference to the storage
     */
    get "storageRef"(): ApiObjectReference | null;
    set "storageRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum CrmTaskLineBillingType {
    LIKE_TASK = 'LIKE_TASK',
    INDIVIDUAL = 'INDIVIDUAL'
}

export const enum CrmTaskLineCommissionType {
    DELIVERY_TO_CUSTOMER = 'DELIVERY_TO_CUSTOMER',
    PICKUP_ON_STORAGE = 'PICKUP_ON_STORAGE'
}

export interface CrmTaskParticipant {

    /**
     * Contact person.
     */
    get "accountPersonRef"(): ApiObjectReference;
    set "accountPersonRef"(value: (ApiObjectReference | Long));

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Observers.
     */
    "observer": boolean;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Vote.
     */
    "vote": boolean | null;

    /**
     * Comment on the vote.
     */
    "voteComment": string | null;
}

export const enum CrmTaskPositionType {
    MATERIAL_LINE = 'MATERIAL_LINE',
    SERVICE_LINE = 'SERVICE_LINE'
}

export interface CrmTaskPriceModifier {

    /**
     * resulting discount or surcharge amount
     */
    readonly "calculatedValue": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * decides whether the value reduces or increases the price
     */
    "modifierType": PriceModifierType;

    /**
     * name of the price modifier
     */
    "name": string | null;

    /**
     * origin of the price modifier
     */
    "sourceType": DocumentPriceModifier$PriceModifierSourceType | null;

    /**
     * value of the price modifier
     */
    "value": number;

    /**
     * decides whether the value is a percentage or a fixed amount
     */
    "valueType": ValueType;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum CrmType {
    TASK = 'TASK',
    DEAL = 'DEAL',
    PROJECT = 'PROJECT'
}

/**
 * CRM document reference
 */
export interface CrmTypedDocumentRef {

    /**
     * Document qualifier
     */
    readonly "documentQualifier": EDocumentQualifier | null;

    /**
     * Document reference
     */
    readonly "documentRef": DocumentRef | null;

    /**
     * Type of the document reference
     */
    readonly "specialRefType": ECrmSpecialDocumentRefType | null;
}

/**
 * List of CRM document references
 */
export interface CrmTypedDocumentRefList extends Array<CrmTypedDocumentRef> {
}

export interface CurrencyReference {

    /**
     * Currency identifier.
     */
    "id": Long | null;

    /**
     * Currency ISO Alpha-3 code.
     */
    "isoAlpha3": string | null;

    /**
     * Currency label.
     */
    readonly "label": string | null;

    /**
     * Currency symbol.
     */
    readonly "symbol": string | null;
}

export interface Customer {

    /**
     * finance account-number of customer
     */
    "accountingNumber": string | null;

    /**
     * active true/false
     */
    readonly "active": boolean | null;

    /**
     * presetting of billing type
     */
    "billingType": AccountBillingType | null;

    /**
     * collective billable
     */
    "collectiveBillable": boolean | null;

    /**
     * Trigger the collective billing manually only?
     */
    "collectiveInvoiceManually": boolean | null;

    /**
     * currency code  IsoAlpha3
     */
    "currencyCode": string | null;

    /**
     * reference to customer group
     */
    get "customerGroupRef"(): ApiObjectReference | null;
    set "customerGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Does the customer have a delivery block?
     */
    "deliveryBlocked": boolean;

    /**
     * reference to the delivery method
     */
    get "deliveryMethodRef"(): ApiObjectReference | null;
    set "deliveryMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * reference to the delivery term
     */
    get "deliveryTermRef"(): ApiObjectReference | null;
    set "deliveryTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Next collective billing due date.
     */
    "dueDate": ScriptingDate | null;

    /**
     * Cron expression for calculating the collective billing.
     */
    "dueDateCalculation": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Maximum possible deliveries.
     */
    "maxDeliveries": number | null;

    /**
     * Credit limit.
     */
    "maximalLoan": number | null;

    /**
     * Next due date after the current one.
     */
    "nextDueDate": ScriptingDate | null;

    /**
     * number of customer
     */
    "number": string | null;

    /**
     * customers number for us
     */
    "ourNumber": string | null;

    /**
     * reference to the payment method
     */
    get "paymentMethodRef"(): ApiObjectReference | null;
    set "paymentMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * reference to the payment term
     */
    get "paymentTermRef"(): ApiObjectReference | null;
    set "paymentTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * country code performance country IsoAlpha3
     */
    "performanceCountryCode": string | null;

    /**
     * reference to product price group
     */
    get "productPriceGroupRef"(): ApiObjectReference | null;
    set "productPriceGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * reference to responsible user
     */
    get "responsibleUserRef"(): ApiObjectReference | null;
    set "responsibleUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Priority for the batch processing.
     */
    "stackProcessingPriority": number | null;

    /**
     * Option for the batch processing.
     */
    "stackProcessingType": AccountOrderStackProcessingType | null;

    /**
     * Taxable or tax free.
     */
    "taxable": boolean;

    /**
     * Deliveries to a non-EU country are taxed with the tax of the destination country instead of as a tax-free export, because the own company is registered for VAT there.
     */
    "taxableInDestinationCountry": boolean | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DangerousGoodInformation {

    /**
     * adr identification number
     */
    "adrNumber": string | null;

    /**
     * classification code
     */
    "classificationCode": string | null;

    /**
     * description
     */
    "description": string | null;

    /**
     * weight of the hazardous part
     */
    "hazardousWeight": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * identification class
     */
    "identificationClass": string | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * packing code
     */
    "packingCode": string | null;

    /**
     * packing group (I, II, III or blank)
     */
    "packingGroup": string | null;

    /**
     * regulation code
     */
    "regulationCode": RegulationCode | null;

    /**
     * regulation Set, e.g. ADR
     */
    "regulationSet": RegulationSet | null;

    /**
     * shipping name
     */
    "shippingName": string | null;

    /**
     * secundary risk of the dangerous good
     */
    "subsidiaryRisk": boolean | null;

    /**
     * technical name
     */
    "technicalName": string | null;

    /**
     * transportation category
     */
    "transportCategory": string | null;

    /**
     * tunnel restriction classes
     */
    "tunnelRestrictionCode": TunnelRestrictionCode | null;

    /**
     * united nations number (un number)
     */
    "unNumber": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum DayOfWeek {
    MONDAY = 'MONDAY',
    TUESDAY = 'TUESDAY',
    WEDNESDAY = 'WEDNESDAY',
    THURSDAY = 'THURSDAY',
    FRIDAY = 'FRIDAY',
    SATURDAY = 'SATURDAY',
    SUNDAY = 'SUNDAY'
}

export const enum DealNotificationEventConfig {
    DEAL_CHANGED = 'DEAL_CHANGED',
    DEAL_COMMENT_MENTIONED = 'DEAL_COMMENT_MENTIONED',
    DEAL_CLOSED_LOOSE = 'DEAL_CLOSED_LOOSE',
    DEAL_CLOSED_WON = 'DEAL_CLOSED_WON',
    DEAL_REMINDER = 'DEAL_REMINDER'
}

export interface DeliveryMethod {

    /**
     * Is this active?
     */
    readonly "active": boolean | null;

    /**
     * Default length unit.
     */
    get "defaultSizeUnit"(): UnitTypeReference | null;
    set "defaultSizeUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * Default weight unit.
     */
    get "defaultWeightUnit"(): UnitTypeReference | null;
    set "defaultWeightUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * Shipping duration in days.
     */
    "deliveryTime": number | null;

    /**
     * description
     */
    "description": string;

    /**
     * Pass the email to the shipper.
     */
    "forwardEmailToShipper": boolean;

    /**
     * Pass the phone number to the shipper.
     */
    "forwardPhoneToShipper": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * Barcode.
     */
    "identifier": string | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * label for this delivery method
     */
    "label": string;

    /**
     * Maximum weight per parcel.
     */
    "maxWeightPerParcel": number | null;

    /**
     * Minimum weight per parcel.
     */
    "minWeightPerParcel": number | null;

    /**
     * Parcel weight source.
     */
    "parcelWeightSource": DeliveryMethodParcelWeightSource;

    /**
     * printDescription
     */
    "printDescription": string | null;

    /**
     * Should a line with this delivery method be transferred into a delivery document with this method?
     */
    "splitIntoNewDocument": boolean;

    /**
     * translations
     */
    "translations": Array<DocumentTypeTerm> | null;

    /**
     * Valid country codes.
     */
    "validCountryCodes": Array<string> | null;

    /**
     * Shipping provider.
     */
    "vdsCarrierId": Long | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum DeliveryMethodParcelWeightSource {
    AUTOMATIC_VIA_DOCUMENT_LINE = 'AUTOMATIC_VIA_DOCUMENT_LINE',
    MANUAL_RECORDING = 'MANUAL_RECORDING'
}

export interface DeliveryTerm {

    /**
     * Is this active?
     */
    "active": boolean | null;

    /**
     * information, how the shipping charges should be calculated
     */
    "calculateFreightChargesFromType": CalculateFreightChargesFromType;

    /**
     * information, when the shipping charges should be calculated
     */
    "calculateFreightChargesWithType": CalculateFreightChargesWithType;

    /**
     * cod gross fee to charge on document
     */
    "codGrossFee": number | null;

    /**
     * cod net fee to charge on document
     */
    "codNetFee": number | null;

    /**
     * Delivery methods.
     */
    "deliveryMethodRefs": Array<ApiObjectReference> | null;

    /**
     * description
     */
    "description": string;

    /**
     * free shipping gross value
     */
    "freeShippingGrossValue": number | null;

    /**
     * free shipping net value
     */
    "freeShippingNetValue": number | null;

    /**
     * calculate shipping charges per parcel
     */
    "freightChargesPerParcel": boolean | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * label for this delivery term
     */
    "label": string;

    /**
     * Account language.
     */
    "languageCode": string | null;

    /**
     * printDescription
     */
    "printDescription": string | null;

    /**
     * Shipping cost article.
     */
    get "shippingCostArticleRef"(): ApiObjectReference;
    set "shippingCostArticleRef"(value: (ApiObjectReference | Long));

    /**
     * translations
     */
    "translations": Array<DocumentTypeTerm> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DisassemblyRequest {

    /**
     * Identifier of the fabrication article to disassemble.
     */
    "articleId": Long;

    /**
     * Quantity of the fabrication article to disassemble.
     */
    "quantity": number;

    /**
     * Identifier of the serial number or lot of the fabrication article (mandatory for serial articles).
     */
    "serialNumberId": Long | null;

    /**
     * Identifier of the storage bin the fabrication article is taken from and the components are booked into.
     */
    "storageBinId": Long;
}

/**
 * Forwards the written data to a document in the DMS
 */
export interface DmsOutputStream {

    "delegate": ShelfFileUploadSession | null;

    "producedFile": ShelfFile | null;

    "shelfCommonMapper": ShelfCommonMapper | null;

    /**
     * After writing has finished: returns the produced file
     * 
     * @return {ShelfFile} 
     */
    getProducedFile(): ShelfFile | null;
}

export interface Document {

    /**
     * Organizational unit identifier.
     */
    "accountId": Long;

    /**
     * Account number of the associated organizational unit.
     */
    readonly "accountNumber": string | null;

    /**
     * Additional information about decisions in the document context.
     */
    readonly "additionalInfo": DocumentAdditionalInfo | null;

    /**
     * Target document category after the picking.
     */
    get "afterPickingTargetDocumentTypeRef"(): ApiObjectReference | null;
    set "afterPickingTargetDocumentTypeRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Invoice amount eligible for the payment discount in base currency.
     */
    "baseCashDiscountableTotalGrossPrice": number | null;

    /**
     * Document base currency.
     */
    "baseCurrencyCode": string | null;

    /**
     * Prepayment amount in base currency.
     */
    "baseDepositPaymentAmount": number | null;

    /**
     * Price adjustments - document, in base currency.
     */
    "baseTotalDocumentPriceModifier": number | null;

    /**
     * Total price - gross in base currency.
     */
    "baseTotalGrossPrice": number | null;

    /**
     * Price adjustments - document line total, in base currency.
     */
    "baseTotalLinePriceModifier": number | null;

    /**
     * Total price - net in base currency.
     */
    "baseTotalNetPrice": number | null;

    /**
     * Reference to the billing account.
     */
    get "billingAccountRef"(): ApiObjectReference | null;
    set "billingAccountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Billing address.
     */
    "billingAddress": DocumentAddress | null;

    /**
     * Billing type.
     */
    "billingType": BillingType;

    /**
     * Leitweg-ID
     */
    "buyerReference": string | null;

    /**
     * Calculation mode.
     */
    "calculationMode": CalculationMode;

    /**
     * State of the call-off contract, calculated from closing, contract end and called-off quantities (call-off contract only).
     */
    readonly "callOffContractState": CallOffContractState | null;

    /**
     * Fulfillment of the call-off contract in percent. Per line at most the contract quantity counts (call-off contract only).
     */
    readonly "callOffFulfillment": number | null;

    /**
     * Reason why the document has been cancelled
     */
    get "cancellationReasonRef"(): ApiCreatableReference | null;
    set "cancellationReasonRef"(value: (ApiCreatableReference | Long) | null);

    /**
     * Total gross amount eligible for the payment discount.
     */
    readonly "cashDiscountableTotalGrossPrice": number | null;

    /**
     * Is this a collective invoice?
     */
    "collectiveInvoice": boolean;

    /**
     * Confirmed delivery date.
     */
    "confirmedDeliveryDate": ScriptingDate | null;

    /**
     * Confirmed delivery end (only when the confirmed delivery date is set).
     */
    "confirmedDeliveryDateEnd": ScriptingDate | null;

    /**
     * Contract details.
     */
    "contractDetail": DocumentContractDetail | null;

    /**
     * Currency (ISO code, Alpha-3).
     */
    "currencyCode": string;

    /**
     * Custom fields.
     */
    "custom": EavDocument | null;

    /**
     * Customer number.
     */
    readonly "customerNumber": string | null;

    /**
     * Default address.
     */
    "defaultAddress": DocumentAddress;

    /**
     * Default storage for new lines.
     */
    get "defaultStorageRef"(): ApiObjectReference | null;
    set "defaultStorageRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Delivery address.
     */
    "deliveryAddress": DocumentAddress | null;

    /**
     * Is the document released for delivery?
     */
    "deliveryApproved": boolean;

    /**
     * Expected delivery date.
     */
    "deliveryDate": ScriptingDate | null;

    /**
     * Expected delivery end (only when the delivery date is set).
     */
    "deliveryDateEnd": ScriptingDate | null;

    /**
     * Reference to the delivery method.
     */
    get "deliveryMethodRef"(): ApiObjectReference | null;
    set "deliveryMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Expected number of parcels (information only).
     */
    "deliveryQuantityPackages": number | null;

    /**
     * Reference to the delivery term.
     */
    get "deliveryTermRef"(): ApiObjectReference | null;
    set "deliveryTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Additional delivery text.
     */
    "deliveryText": string | null;

    /**
     * Agreed deposit amount.
     */
    "depositPaymentAmount": number | null;

    /**
     * Agreed deposit date.
     */
    readonly "depositPaymentDate": ScriptingDate | null;

    /**
     * Document date.
     */
    "documentDate": ScriptingDate;

    /**
     * Document state instance.
     */
    readonly "documentState": DocumentTypeState | null;

    /**
     * Document type (internal).
     */
    readonly "documentType": string | null;

    /**
     * Document category.
     */
    readonly "documentTypeCategory": DocumentCategory | null;

    /**
     * Document type identifier.
     */
    readonly "documentTypeId": Long | null;

    /**
     * Drop shipping.
     */
    readonly "dropShipping": boolean | null;

    /**
     * Is the drop shipping document released for invoicing?
     */
    readonly "dropShippingInvoiceApproved": boolean | null;

    /**
     * Calculation mode actually applied, horizontal as soon as a line has a user defined tax amount
     */
    readonly "effectiveCalculationMode": CalculationMode | null;

    /**
     * EN16931 profile for electronic invoices.
     */
    "en16931Profile": EN16931Profile | null;

    /**
     * Exchange rate.
     */
    "exchangeRate": number | null;

    /**
     * Exchange rate determination origin.
     */
    "exchangeRateOrigin": ExchangeRateOrigin | null;

    /**
     * External identifier.
     */
    "externalIdentifier": string | null;

    /**
     * External document number.
     */
    "externalNumber": string | null;

    /**
     * Payment reference from an external system, e.g. the transaction id of the payment provider.
     */
    "externalPaymentReference": string | null;

    /**
     * Fabrication details.
     */
    "fabricationDetail": DocumentFabricationDetail | null;

    /**
     * Pass the email to the shipper.
     */
    "forwardEmailToShipper": boolean;

    /**
     * Pass the phone number to the shipper.
     */
    "forwardPhoneToShipper": boolean;

    /**
     * Is the document frozen?
     */
    readonly "frozen": boolean | null;

    /**
     * Total gross weight.
     */
    "grossWeight": number | null;

    /**
     * Total weight unit.
     */
    get "grossWeightUnit"(): UnitTypeReference | null;
    set "grossWeightUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * Document import mode.
     */
    readonly "importType": DocumentImportType | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Language.
     */
    "languageCode": string | null;

    /**
     * Document lines.
     */
    "lines": Array<DocumentLine> | null;

    /**
     * Location (for fabrication orders).
     */
    get "locationRef"(): ApiObjectReference | null;
    set "locationRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Predominant supply of a sales document (goods or services). Empty for all other documents. Only taken over from the request if mainSupplyTypeOrigin is USER_DEFINED, then it is required.
     */
    "mainSupplyType": DocumentSupplyType | null;

    /**
     * Origin of the main supply type. AUTOMATIC determines it from the document lines, PREDECESSOR takes over the value set by the user in the predecessor of a credit note or cancellation, USER_DEFINED keeps the value set by the user.
     */
    "mainSupplyTypeOrigin": DocumentSupplyTypeOrigin | null;

    /**
     * Maximum possible deliveries.
     */
    "maxDeliveries": number | null;

    /**
     * Document number.
     */
    "number": string;

    /**
     * Name of the ordering person.
     */
    "orderedBy": string | null;

    /**
     * Ordered by the contact person.
     */
    get "orderedByPersonRef"(): ApiObjectReference | null;
    set "orderedByPersonRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Order date.
     */
    "orderedOn": ScriptingDate | null;

    /**
     * Customer number at the supplier.
     */
    readonly "ourCustomerNumber": string | null;

    /**
     * Reference to the payment method.
     */
    get "paymentMethodRef"(): ApiObjectReference | null;
    set "paymentMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Is a payment plan present?
     */
    "paymentPlan": boolean;

    /**
     * Reference to the payment term.
     */
    "paymentTermRef": PaymentTermRef | null;

    /**
     * Country code of the performance country (ISO Alpha-3).
     */
    "performanceCountryCode": string | null;

    /**
     * Performance date.
     */
    "performanceDate": ScriptingDate | null;

    /**
     * Receipt details.
     */
    "posDetail": DocumentPosDetail | null;

    /**
     * POS payment lines.
     */
    "posPayments": Array<DocumentPosPayment> | null;

    /**
     * Receipt: balance.
     * A positive value is the amount still to be paid.
     * A negative value is the overpaid amount or change.
     */
    "posReceiptBalance": number | null;

    /**
     * Is the receipt balanced, i.e. paid with no change?
     * True when the receipt is balanced.
     */
    "posReceiptBalanced": boolean;

    /**
     * Change.
     */
    "posReceiptChangeAmount": number | null;

    /**
     * Is the receipt paid?
     * True when the receipt is paid.
     */
    "posReceiptPayed": boolean;

    /**
     * Receipt: total payment amount.
     */
    "posReceiptPaymentSum": number | null;

    /**
     * Prepayment applies because a deposit invoice was created for this order. The payment term of the order remains unchanged.
     */
    readonly "prepaymentByDepositInvoice": boolean;

    /**
     * Price changes (e.g. discounts).
     */
    "priceModifiers": Array<DocumentPriceModifier> | null;

    /**
     * Is this processed by the workflow?
     */
    readonly "processedByWorkflow": boolean | null;

    /**
     * Is the document published (printed, sent by email)?
     */
    readonly "published": boolean | null;

    /**
     * Document qualifier.
     */
    readonly "qualifier": DocumentQualifier | null;

    /**
     * Order number from the predecessor document.
     */
    readonly "referencedOrderNumber": string | null;

    /**
     * Report group, if it deviates from the default.
     */
    get "reportGroupRef"(): ApiObjectReference | null;
    set "reportGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Reference to the responsible user.
     */
    get "responsibleUserRef"(): ApiObjectReference | null;
    set "responsibleUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Return delivery address.
     */
    "returnDeliveryAddress": DocumentAddress | null;

    /**
     * Final amount rounding: difference between the rounded gross amount and (net + VAT).
     */
    readonly "roundingAmount": number | null;

    /**
     * Sales agent number.
     */
    readonly "salesAgentNumber": string | null;

    /**
     * Reference to the assigned sales channel.
     */
    get "salesChannelRef"(): ApiObjectReference | null;
    set "salesChannelRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Deviating VAT identification number of the own company under which the document is invoiced; empty if the one of the company address applies.
     */
    readonly "sellerTaxIdentificationNumber": string | null;

    /**
     * Total of the shipping costs (net and gross).
     */
    readonly "shippingCostSum": number | null;

    /**
     * Shipping cost lines.
     */
    "shippingCosts": Array<DocumentShippingCost> | null;

    /**
     * Shipping date.
     */
    "shippingDate": ScriptingDate | null;

    /**
     * Country code of the country of origin (ISO Alpha-3).
     */
    "sourceCountryCode": string | null;

    /**
     * Priority in the batch processing.
     */
    "stackProcessingPriority": number | null;

    /**
     * Processing option for the batch.
     */
    "stackProcessingType": OrderStackProcessingType | null;

    /**
     * Supplier number.
     */
    readonly "supplierNumber": string | null;

    /**
     * Document tags.
     */
    "tags": Array<TagDto> | null;

    /**
     * VAT ID validation status.
     */
    readonly "taxIdVerificationState": TaxIdVerificationState | null;

    /**
     * VAT identification number.
     */
    "taxIdentificationNumber": string | null;

    /**
     * Is the reverse charge procedure under §13b UStG applied?
     */
    "taxLiabilityReversed": boolean;

    /**
     * Place of the taxable performance.
     */
    "taxPerformanceLocation": TaxPerformanceLocationType | null;

    /**
     * Taxable or tax free.
     */
    "taxable": boolean;

    /**
     * For a non-EU place of performance the document is taxed with the tax of that country instead of as a tax-free export, because the own company is registered for VAT there.
     */
    "taxableInDestinationCountry": boolean;

    /**
     * Document tax summary.
     */
    readonly "taxes": Array<DocumentTax> | null;

    /**
     * Document texts.
     */
    "texts": Array<DocumentText> | null;

    /**
     * Total price before discount [gross, net].
     */
    readonly "totalBeforeModifier": number | null;

    /**
     * Total document discount [gross, net].
     */
    readonly "totalDocumentPriceModifier": number | null;

    /**
     * Total price gross.
     */
    readonly "totalGrossPrice": number | null;

    /**
     * total gross Volume in cubic meters
     */
    readonly "totalGrossVolumeInCubicMeters": number | null;

    /**
     * Total line discount [gross, net].
     */
    readonly "totalLinePriceModifier": number | null;

    /**
     * Total price net.
     */
    readonly "totalNetPrice": number | null;

    /**
     * Total additional VAT on used parts (§ 10 Abs. 5 UStG).
     */
    readonly "totalPartsTax": number | null;

    /**
     * Total discount [gross, net].
     */
    readonly "totalPriceModifier": number | null;

    /**
     * Total of all tax amounts (VAT and used-parts VAT).
     */
    readonly "totalTax": number | null;

    /**
     * Total VAT.
     */
    readonly "totalVat": number | null;

    /**
     * Gross invoice amount according to the supplier, only compared with the calculated total (purchase only)
     */
    "userDefinedTotalGrossPrice": number | null;

    /**
     * The total weight was set manually.
     */
    "userDefinedWeight": boolean | null;

    /**
     * Validation status for electronic invoices.
     */
    readonly "valitoolValidationState": EInvoiceValidationState | null;

    /**
     * Value date.
     */
    "valueDate": ScriptingDate | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentAdditionalInfo {

    /**
     * Buyer reference origin.
     */
    readonly "buyerReferenceOrigin": BuyerReferenceOrigin | null;

    /**
     * Calculation mode origin.
     */
    readonly "calculationModeOrigin": CalculationModeOrigin | null;

    /**
     * Parameters used in the {@link DocumentContext}.
     */
    "contextParameters": Array<AdditionalParameter> | null;

    /**
     * Electronic invoice profile origin.
     */
    readonly "en16931Origin": EN16931Origin | null;

    /**
     * Targets for the incoming goods for the whole document.
     */
    "incomingGoodsTarget": DocumentAdditionalInfo$IncomingGoodsTarget | null;

    /**
     * Targets for the incoming goods per document line.
     */
    "incomingGoodsTargetsPerLine": Array<DocumentAdditionalInfo$IncomingGoodsTargetOfLine> | null;

    /**
     * Language origin.
     */
    "languageCodeOrigin": LanguageCodeOrigin | null;

    /**
     * Contains the results of previous user decisions on this Document.
     */
    readonly "previousDecisions": string | null;

    /**
     * Active rounding mode for this document (frozen from the SalesChannel).
     */
    readonly "roundingMode": DocumentRounding | null;

    /**
     * Identifiers of the seller as stated in an imported electronic invoice.
     */
    readonly "sellerIdentifiers": DocumentAdditionalInfo$SellerIdentifiers | null;

    /**
     * Tax situation origin.
     */
    "taxSituationOrigin": TaxSituationOrigin | null;

    /**
     * Origin of the taxable settings of the document.
     */
    "taxableOrigin": TaxableOrigin | null;

    /**
     * Translations.
     */
    "translations": Array<DocumentAdditionalInfo$PrintedTranslatedField> | null;
}

export interface DocumentAdditionalInfo$IncomingGoodsTarget {

    /**
     * Pick trolley for the incoming goods.
     */
    "pickTrolleyId": Long | null;

    /**
     * Storage bin for the incoming goods.
     */
    "storageBinId": Long | null;
}

export interface DocumentAdditionalInfo$IncomingGoodsTargetOfLine {

    /**
     * Document line identifier.
     */
    "lineId": Long | null;

    /**
     * Pick trolley for the incoming goods.
     */
    "pickTrolleyId": Long | null;

    /**
     * Predecessor document line identifier.
     */
    "sourceLineId": Long | null;

    /**
     * Storage bin for the incoming goods.
     */
    "storageBinId": Long | null;
}

export interface DocumentAdditionalInfo$PrintedTranslatedField {

    /**
     * Translation.
     */
    "content": string | null;

    /**
     * For which entity?
     */
    "entityName": string | null;

    /**
     * Field name.
     */
    "fieldName": string | null;
}

export interface DocumentAdditionalInfo$SellerIdentifiers {

    /**
     * Global location number (GLN) of the seller.
     */
    "globalLocationNumber": string | null;

    /**
     * Normalized IBANs of the seller taken from the payment instructions.
     */
    "ibans": Array<string> | null;

    /**
     * VAT identification number of the seller.
     */
    "taxIdentificationNumber": string | null;

    /**
     * Tax number of the seller.
     */
    "taxNumber": string | null;
}

export interface DocumentAddress {

    /**
     * Reference to the account.
     */
    get "accountRef"(): ApiObjectReference | null;
    set "accountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Additional address line1
     */
    "additionalAddressLine1": string | null;

    /**
     * Additional address line2
     */
    "additionalAddressLine2": string | null;

    /**
     * city
     */
    "city": string | null;

    /**
     * country code IsoAlpha3
     */
    "countryCode": string | null;

    /**
     * Delivery method.
     */
    get "deliveryMethodRef"(): ApiObjectReference | null;
    set "deliveryMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Delivery terms.
     */
    get "deliveryTermRef"(): ApiObjectReference | null;
    set "deliveryTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * GLN
     */
    "globalLocationNumber": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Language Code
     */
    "languageCode": string | null;

    /**
     * Mail contact
     */
    "mailContact": string | null;

    /**
     * address line 1
     */
    "name1": string | null;

    /**
     * address line 2
     */
    "name2": string | null;

    /**
     * address line 3
     */
    "name3": string | null;

    /**
     * Payment method.
     */
    get "paymentMethodRef"(): ApiObjectReference | null;
    set "paymentMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Payment terms.
     */
    get "paymentTermRef"(): ApiObjectReference | null;
    set "paymentTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Phone contact
     */
    "phoneContact": string | null;

    /**
     * Post office box
     */
    "postOfficeBox": string | null;

    /**
     * Postcode
     */
    "postcode": string | null;

    /**
     * Region
     */
    get "regionRef"(): ApiObjectReference | null;
    set "regionRef"(value: (ApiObjectReference | Long) | null);

    /**
     * salutation for this address
     */
    "salutation": string | null;

    /**
     * Street
     */
    "street": string | null;

    /**
     * Street address number
     */
    "streetAddressNumber": string | null;

    /**
     * Title.
     */
    "title": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum DocumentCategory {
    CUSTOMER_OFFER = 'CUSTOMER_OFFER',
    CUSTOMER_ORDER = 'CUSTOMER_ORDER',
    CUSTOMER_DELIVERY_DOCUMENT = 'CUSTOMER_DELIVERY_DOCUMENT',
    CUSTOMER_INVOICE = 'CUSTOMER_INVOICE',
    CUSTOMER_PROFORMA_INVOICE = 'CUSTOMER_PROFORMA_INVOICE',
    CUSTOMER_DELIVERY_INVOICE = 'CUSTOMER_DELIVERY_INVOICE',
    CUSTOMER_PROGRESS_INVOICE = 'CUSTOMER_PROGRESS_INVOICE',
    CUSTOMER_FINAL_INVOICE = 'CUSTOMER_FINAL_INVOICE',
    CUSTOMER_PARTIAL_INVOICE = 'CUSTOMER_PARTIAL_INVOICE',
    CUSTOMER_INVOICE_CANCELLATION = 'CUSTOMER_INVOICE_CANCELLATION',
    CUSTOMER_DELIVERY_INVOICE_CANCELLATION = 'CUSTOMER_DELIVERY_INVOICE_CANCELLATION',
    CUSTOMER_PROGRESS_INVOICE_CANCELLATION = 'CUSTOMER_PROGRESS_INVOICE_CANCELLATION',
    CUSTOMER_FINAL_INVOICE_CANCELLATION = 'CUSTOMER_FINAL_INVOICE_CANCELLATION',
    CUSTOMER_PARTIAL_INVOICE_CANCELLATION = 'CUSTOMER_PARTIAL_INVOICE_CANCELLATION',
    CUSTOMER_DEPOSIT_INVOICE = 'CUSTOMER_DEPOSIT_INVOICE',
    CUSTOMER_DEPOSIT_INVOICE_CANCELLATION = 'CUSTOMER_DEPOSIT_INVOICE_CANCELLATION',
    CUSTOMER_CREDIT_NOTE_WITH_STOCK = 'CUSTOMER_CREDIT_NOTE_WITH_STOCK',
    CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK = 'CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK',
    CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK_CANCELLATION = 'CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK_CANCELLATION',
    CUSTOMER_CREDIT_NOTE_WITH_STOCK_CANCELLATION = 'CUSTOMER_CREDIT_NOTE_WITH_STOCK_CANCELLATION',
    CUSTOMER_RETURN_ANNOUNCEMENT = 'CUSTOMER_RETURN_ANNOUNCEMENT',
    CUSTOMER_GOODS_RETURN = 'CUSTOMER_GOODS_RETURN',
    SUPPLIER_PRICE_REQUEST = 'SUPPLIER_PRICE_REQUEST',
    SUPPLIER_ORDER = 'SUPPLIER_ORDER',
    SUPPLIER_DELIVERY_DOCUMENT = 'SUPPLIER_DELIVERY_DOCUMENT',
    SUPPLIER_INVOICE = 'SUPPLIER_INVOICE',
    SUPPLIER_DELIVERY_INVOICE = 'SUPPLIER_DELIVERY_INVOICE',
    SUPPLIER_CREDIT_NOTE_WITH_STOCK = 'SUPPLIER_CREDIT_NOTE_WITH_STOCK',
    SUPPLIER_CREDIT_NOTE_WITHOUT_STOCK = 'SUPPLIER_CREDIT_NOTE_WITHOUT_STOCK',
    SUPPLIER_DEPOSIT_INVOICE = 'SUPPLIER_DEPOSIT_INVOICE',
    SUPPLIER_PROGRESS_INVOICE = 'SUPPLIER_PROGRESS_INVOICE',
    SUPPLIER_PARTIAL_INVOICE = 'SUPPLIER_PARTIAL_INVOICE',
    SUPPLIER_FINAL_INVOICE = 'SUPPLIER_FINAL_INVOICE',
    COMMISSION_SETTLEMENT = 'COMMISSION_SETTLEMENT',
    COMMISSION_SETTLEMENT_CANCELLATION = 'COMMISSION_SETTLEMENT_CANCELLATION',
    COMMISSION_STATEMENT = 'COMMISSION_STATEMENT',
    SUPPLIER_COMMISSION_CREDIT_NOTE = 'SUPPLIER_COMMISSION_CREDIT_NOTE',
    SUPPLIER_COMMISSION_CREDIT_NOTE_CANCELLATION = 'SUPPLIER_COMMISSION_CREDIT_NOTE_CANCELLATION',
    CUSTOMER_SUBSCRIPTION_CONTRACT = 'CUSTOMER_SUBSCRIPTION_CONTRACT',
    CUSTOMER_CALL_OFF_CONTRACT = 'CUSTOMER_CALL_OFF_CONTRACT',
    SUPPLIER_ORDER_CONTRACT = 'SUPPLIER_ORDER_CONTRACT',
    POS_CASH_JOURNAL_OPENING = 'POS_CASH_JOURNAL_OPENING',
    POS_CASH_RECEIPT = 'POS_CASH_RECEIPT',
    POS_RETURN_CASH_RECEIPT = 'POS_RETURN_CASH_RECEIPT',
    POS_CASH_JOURNAL_DEPOSIT = 'POS_CASH_JOURNAL_DEPOSIT',
    POS_CASH_JOURNAL_EXPENSE = 'POS_CASH_JOURNAL_EXPENSE',
    POS_CASH_JOURNAL_DEPOSIT_CANCELLATION = 'POS_CASH_JOURNAL_DEPOSIT_CANCELLATION',
    POS_CASH_JOURNAL_EXPENSE_CANCELLATION = 'POS_CASH_JOURNAL_EXPENSE_CANCELLATION',
    POS_CASH_JOURNAL_WITHDRAWAL_CANCELLATION = 'POS_CASH_JOURNAL_WITHDRAWAL_CANCELLATION',
    POS_CASH_JOURNAL_WITHDRAWAL = 'POS_CASH_JOURNAL_WITHDRAWAL',
    POS_CASH_JOURNAL_CLOSING = 'POS_CASH_JOURNAL_CLOSING',
    FABRICATION_ORDER = 'FABRICATION_ORDER'
}

export const enum DocumentCommissionOrigin {
    NOT_COMMISSIONABLE = 'NOT_COMMISSIONABLE',
    USER_DEFINED = 'USER_DEFINED',
    AUTOMATIC = 'AUTOMATIC',
    PREDECESSOR = 'PREDECESSOR',
    RECALCULATE = 'RECALCULATE'
}

export interface DocumentContractDetail {

    /**
     * Is the contract active?
     */
    "active": boolean | null;

    /**
     * Assets the contract detail refers to.
     */
    "assetRefs": Array<ApiObjectReference> | null;

    /**
     * Bill immediately?
     */
    "calculateDirectly": boolean | null;

    /**
     * Time at which the contract was closed manually (header only, call-off contract).
     */
    readonly "closedAt": ScriptingDateTime | null;

    /**
     * User who closed the contract manually (header only, call-off contract).
     */
    readonly "closedByUserRef": ApiObjectReference | null;

    /**
     * Reason for closing the contract before the contract quantity was reached (header only, call-off contract).
     */
    readonly "closingReason": string | null;

    /**
     * Due date.
     */
    "dueDate": ScriptingDate | null;

    /**
     * Cron expression for calculating the due date. Required for subscription contracts.
     */
    "dueDateCalculation": string | null;

    /**
     * Contract end (header only).
     */
    "endDate": ScriptingDate | null;

    /**
     * Rule for call-offs beyond the contract quantity. On the header the default for all lines, on a line a deviating rule (call-off contract).
     */
    "excessCallOffRule": ExcessCallOffRule | null;

    /**
     * Permitted excess call-off in percent of the contract quantity. On the header the default for all lines, on a line a deviating value (call-off contract).
     */
    "excessCallOffTolerance": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Latest possible termination date for the customer.
     */
    "lastCustomerCancellationDate": ScriptingDate | null;

    /**
     * Latest possible termination date for the provider.
     */
    "lastProviderCancellationDate": ScriptingDate | null;

    /**
     * Next due date.
     */
    "nextDueDate": ScriptingDate | null;

    /**
     * Date from which the task for the current due date is created.
     */
    readonly "nextTaskCreationDate": ScriptingDate | null;

    /**
     * Show in the portal?
     */
    "publishInPortal": boolean | null;

    /**
     * Term from.
     */
    "runtimeFromDate": ScriptingDate | null;

    /**
     * Term until.
     */
    "runtimeToDate": ScriptingDate | null;

    /**
     * Permitted shortfall in percent of the contract quantity. On the header the default for all lines, on a line a deviating value (call-off contract).
     */
    "shortfallTolerance": number | null;

    /**
     * Contract start (header only).
     */
    "startDate": ScriptingDate | null;

    /**
     * Due date for which the last task was created. A task is created again as soon as the due date differs from it.
     */
    readonly "taskCreatedForDueDate": ScriptingDate | null;

    /**
     * Cron expression for calculating the next task creation. Lines without their own expression use the one of the header.
     */
    "taskCreationPeriod": string | null;

    /**
     * Template for automatic task creation (header only).
     */
    get "taskTemplateRef"(): ApiObjectReference | null;
    set "taskTemplateRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentFabricationDetail {

    /**
     * References to the child fabrication orders, sorted by their position.
     */
    readonly "childFabricationOrderRefs": Array<DocumentRef> | null;

    /**
     * Material storage.
     */
    get "componentsStorageRef"(): ApiObjectReference | null;
    set "componentsStorageRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Custom field.
     */
    "custom": EavFabrication | null;

    /**
     * Defect storage bin (when the storage uses storage bins).
     */
    get "defectiveStorageBinRef"(): ApiObjectReference | null;
    set "defectiveStorageBinRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Defect storage.
     */
    get "defectiveStorageRef"(): ApiObjectReference | null;
    set "defectiveStorageRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Minimum degree of fulfillment.
     */
    "minimumDegreeOfFulfillment": number | null;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * Reference to the parent fabrication order.
     */
    readonly "parentFabricationOrderRef": DocumentRef | null;

    /**
     * Quality assurance storage bin (when the storage uses storage bins).
     */
    get "qualityAssuranceStorageBinRef"(): ApiObjectReference | null;
    set "qualityAssuranceStorageBinRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Quality assurance storage.
     */
    get "qualityAssuranceStorageRef"(): ApiObjectReference | null;
    set "qualityAssuranceStorageRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Start date.
     */
    "startDate": ScriptingDate | null;

    /**
     * Target storage bin (when the storage uses storage bins).
     */
    get "targetStorageBinRef"(): ApiObjectReference | null;
    set "targetStorageBinRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Target storage.
     */
    get "targetStorageRef"(): ApiObjectReference | null;
    set "targetStorageRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Workbench storage bin (when the storage uses storage bins).
     */
    get "workbenchStorageBinRef"(): ApiObjectReference | null;
    set "workbenchStorageBinRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Workbench storage.
     */
    get "workbenchStorageRef"(): ApiObjectReference | null;
    set "workbenchStorageRef"(value: (ApiObjectReference | Long) | null);
}

export interface DocumentFinanceBooking {

    /**
     * Comment.
     */
    "comment": string | null;

    /**
     * Cost center.
     */
    "costCenter1": string | null;

    /**
     * Booking text.
     */
    "description": string | null;

    /**
     * Document line identifier.
     */
    "documentLineId": Long | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Finance account number.
     */
    "ledgerNumber": string | null;

    /**
     * Transaction key.
     */
    "transactionKey": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum DocumentImportType {
    NOT_IMPORTED = 'NOT_IMPORTED',
    TRANSFERABLE = 'TRANSFERABLE',
    TRANSFERABLE_AND_EDITABLE = 'TRANSFERABLE_AND_EDITABLE',
    HISTORICAL_DATA = 'HISTORICAL_DATA',
    E_INVOICE = 'E_INVOICE',
    EXTERNALLY_CREATED = 'EXTERNALLY_CREATED'
}

export interface DocumentLine {

    /**
     * Article.
     */
    "articleId": Long | null;

    /**
     * §13b UStG preset of the article.
     */
    readonly "articleTaxLiabilityReversed": boolean | null;

    /**
     * Base unit content.
     */
    "baseCapacity": number | null;

    /**
     * Base unit.
     */
    get "baseCapacityUnit"(): UnitTypeReference | null;
    set "baseCapacityUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * Reference to the base line.
     */
    "baseLineId": Long | null;

    /**
     * Price per unit in base currency.
     */
    "basePrice": number | null;

    /**
     * Line net sales value in base currency.
     */
    "baseSalesValueNet": number | null;

    /**
     * Price adjustments - proportionally from the document, in base currency.
     */
    "baseTotalDocumentPriceModifier": number | null;

    /**
     * Total line price in base currency.
     */
    "baseTotalLinePrice": number | null;

    /**
     * Price adjustments - line, in base currency.
     */
    "baseTotalLinePriceModifier": number | null;

    /**
     * Bookings.
     */
    "bookings": Array<DocumentLineBooking> | null;

    /**
     * Calculated tax amount, only set while the tax amount is user defined
     */
    readonly "calculatedTaxValue": number | null;

    /**
     * Calculated line total [gross, net], only set while the line total is user defined
     */
    readonly "calculatedTotalLinePrice": number | null;

    /**
     * Calculation structure.
     */
    "calculationData": string | null;

    /**
     * Called-off quantity in percent of the contract quantity, above 100 on excess call-off (call-off contract only).
     */
    readonly "callOffFulfillment": number | null;

    /**
     * Quantity called off so far by orders (call-off contract only).
     */
    readonly "calledOffQuantity": number | null;

    /**
     * Unit of measure content.
     */
    "capacity": number | null;

    /**
     * Unit of measure.
     */
    get "capacityUnit"(): UnitTypeReference | null;
    set "capacityUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * Is this line eligible for the payment discount?
     */
    "cashDiscountable": boolean | null;

    /**
     * Commission origin.
     */
    "commissionOrigin": DocumentCommissionOrigin | null;

    /**
     * Is this line eligible for commission?
     */
    "commissionable": boolean | null;

    /**
     * Commissions.
     */
    "commissions": Array<DocumentLineCommission> | null;

    /**
     * Is this line completely processed?
     */
    readonly "complete": boolean;

    /**
     * Components.
     */
    "components": Array<DocumentLineComponent> | null;

    /**
     * Confirmed delivery date.
     */
    "confirmedDeliveryDate": ScriptingDate | null;

    /**
     * Confirmed delivery period end (only required for delivery periods when the delivery date is set).
     */
    "confirmedDeliveryDateEnd": ScriptingDate | null;

    /**
     * Contract information.
     */
    "contractDetail": DocumentContractDetail | null;

    /**
     * Dissolved into container articles.
     */
    readonly "convertedIntoBundleArticleRef": ApiObjectReference | null;

    /**
     * Schema to distribute the amount of this line onto other purchase lines.
     */
    get "costDistributionSchemaRef"(): ApiObjectReference | null;
    set "costDistributionSchemaRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Distribution of the amount of this line onto other purchase lines. Lines assigned here receive the costs, otherwise they are distributed onto the lines of this document.
     */
    "costDistributions": Array<DocumentLineCostDistribution> | null;

    /**
     * Country of origin.
     */
    "country": CountryReference | null;

    /**
     * Region of the payment when it comes from within the country.
     */
    get "countryRegion"(): ApiObjectReference | null;
    set "countryRegion"(value: (ApiObjectReference | Long) | null);

    /**
     * Custom fields.
     */
    "custom": EavDocumentline | null;

    /**
     * Reference to the customer order line.
     */
    "customerOrderLineRef": DocumentLineRef | null;

    /**
     * Customs tariff number.
     */
    "customsTariffNumber": string | null;

    /**
     * Delivery date.
     */
    "deliveryDate": ScriptingDate | null;

    /**
     * Expected delivery period end (only required for delivery periods when the delivery date is set).
     */
    "deliveryDateEnd": ScriptingDate | null;

    /**
     * Delivery method.
     */
    get "deliveryMethodRef"(): ApiObjectReference | null;
    set "deliveryMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Delivery term.
     */
    get "deliveryTermRef"(): ApiObjectReference | null;
    set "deliveryTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Delivery text.
     */
    "deliveryText": string | null;

    /**
     * Article description.
     */
    "description": string | null;

    /**
     * Whether the fabrication article is disassembled into its components on goods arrival.
     */
    "disassemblyOnGoodsArrival": boolean | null;

    /**
     * Quantity of the fabrication article that is disassembled into its components on goods arrival. Empty means the whole line quantity.
     */
    "disassemblyQuantity": number | null;

    /**
     * Is this line eligible for discount?
     */
    "discountable": boolean | null;

    /**
     * Should labels be printed for this line?
     */
    "doPrintLabel": boolean;

    /**
     * Drop shipping policy.
     */
    "dropShippingPolicy": DropShippingPolicy | null;

    /**
     * External article description.
     */
    readonly "externalArticleDescription": string | null;

    /**
     * External article name.
     */
    readonly "externalArticleName": string | null;

    /**
     * External article number.
     */
    readonly "externalArticleNumber": string | null;

    /**
     * Line number in the business partner's document, e.g. the invoice line identifier (BT-126) of an imported e-invoice.
     */
    readonly "externalLineNumber": string | null;

    /**
     * External reference to the VDS parcel.
     */
    "externalReferenceVds": string | null;

    /**
     * Whether the article of this line is a fabrication article.
     */
    readonly "fabricationArticle": boolean;

    /**
     * Components.
     */
    "fabricationComponents": Array<DocumentLineFabricationComponent> | null;

    /**
     * Fabrication details.
     */
    "fabricationDetail": DocumentLineFabricationDetail | null;

    /**
     * Finance booking.
     */
    "financeBooking": DocumentFinanceBooking | null;

    /**
     * Gross weight.
     */
    "grossWeight": number | null;

    /**
     * Gross weight unit.
     */
    get "grossWeightUnit"(): UnitTypeReference | null;
    set "grossWeightUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * Does the article have accessories?
     */
    "hasAccessories": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Accessory insert term.
     */
    "insertTerm": AccessoryInsertTerm | null;

    /**
     * Internal price change information.
     */
    "internalPriceModifierInfo": string | null;

    /**
     * Internal tax information.
     */
    "internalVatInfo": string | null;

    /**
     * Line type.
     */
    "lineType": DocumentLineType;

    /**
     * Reference to the accessory's main article line.
     */
    get "mainArticleLineRef"(): ApiObjectReference | null;
    set "mainArticleLineRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Article name.
     */
    "name": string | null;

    /**
     * Net calculation purchase price
     */
    "netCalculationPurchasePrice": number | null;

    /**
     * Net weight.
     */
    "netWeight": number | null;

    /**
     * Net weight unit.
     */
    get "netWeightUnit"(): UnitTypeReference | null;
    set "netWeightUnit"(value: (UnitTypeReference | Long) | null);

    /**
     * Article number.
     */
    "number": string | null;

    /**
     * Bundle article the received goods of this line are converted into.
     */
    readonly "onGoodsArrivalConvertIntoBundleArticleRef": ApiObjectReference | null;

    /**
     * Quantity not yet called off, 0 on excess call-off (call-off contract only).
     */
    readonly "openCallOffQuantity": number | null;

    /**
     * Shipper-specific information.
     */
    "packageOptions": string | null;

    /**
     * Whether used-parts tax (Altteilesteuer) applies to this line; null takes the setting of the line's tax schema, true/false overrides it.
     */
    "partsTaxApplicable": boolean | null;

    /**
     * Taxable base amount of the used-parts tax for this line.
     */
    readonly "partsTaxBaseAmount": number | null;

    /**
     * Performance date.
     */
    "performanceDate": ScriptingDate | null;

    /**
     * Quantity in the picking process.
     */
    readonly "pickingQuantity": number | null;

    /**
     * POS information.
     */
    "posDetail": DocumentLinePosDetail | null;

    /**
     * Position number.
     */
    readonly "position": number | null;

    /**
     * Position number across all article lines.
     */
    readonly "positionOfArticleLine": number | null;

    /**
     * Pre-ordered quantity in the picking process.
     */
    readonly "preOrderPickedQuantity": number | null;

    /**
     * Preset value for the price calculation.
     */
    readonly "presetPrice": number | null;

    /**
     * Contains the results of previous user decisions on this DocumentLine.
     */
    readonly "previousDecisions": JsonNode | null;

    /**
     * Price per quantity [gross, net].
     */
    "price": number | null;

    /**
     * Applied price changes.
     */
    "priceModifiers": Array<DocumentPriceModifier> | null;

    /**
     * Price origin.
     */
    readonly "priceOrigin": ProductPriceOrigin | null;

    /**
     * Price determination criteria.
     */
    readonly "priceSelectionCriteria": PriceSelectionCriteria | null;

    /**
     * Price unit.
     */
    "priceUnit": number | null;

    /**
     * Product type.
     */
    "productType": ProductType | null;

    /**
     * Is this a progress invoice line?
     */
    "progressInvoice": boolean | null;

    /**
     * Quantity.
     */
    "quantity": number | null;

    /**
     * Processed quantity.
     */
    readonly "quantityCommitted": number | null;

    /**
     * Should the DocumentLine be recalculated from the components?
     */
    "recalcLinePriceViaComponents": boolean;

    /**
     * Return details.
     */
    "returnDetail": DocumentLineReturnDetail | null;

    /**
     * Gross profit determination.
     */
    readonly "revenueCalculation": RevenueCalculation | null;

    /**
     * Net total price (after the price changes).
     */
    readonly "salesValueNet": number | null;

    /**
     * Serial type.
     */
    readonly "serialType": ArticleSerialType | null;

    /**
     * Open remaining amount of the open item to settle (only in the response).
     */
    "settledOpenItemBalance": number | null;

    /**
     * Note on the open item line - transferred into the open item comment on closing.
     */
    "settledOpenItemComment": string | null;

    /**
     * Payment discount of the open item to settle that is applicable at the document date (only in the response).
     */
    "settledOpenItemDiscountAmount": number | null;

    /**
     * Due date of the open item to settle (only in the response).
     */
    "settledOpenItemPaymentDueDate": ScriptingDate | null;

    /**
     * Reference to the open item to settle (only for OPEN_ITEM_SETTLEMENT).
     */
    get "settledOpenItemRef"(): ApiObjectReference | null;
    set "settledOpenItemRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Shipping cost details; only set for shipping cost lines that are kept as a numbered document line (e.g. in a collective invoice).
     */
    "shippingCostDetail": RequestDocumentLineShippingCostDetail | null;

    /**
     * Shipping date.
     */
    "shippingDate": ScriptingDate | null;

    /**
     * Reference to the predecessor document line.
     */
    "sourceLineRef": DocumentLineRef | null;

    /**
     * Reference to the storage.
     */
    get "storage"(): ApiObjectReference | null;
    set "storage"(value: (ApiObjectReference | Long) | null);

    /**
     * picking hint
     */
    "storageInfo": string | null;

    /**
     * Reference to the supplier order line.
     */
    "supplierOrderLineIds": Array<Long> | null;

    /**
     * Is §13b UStG applied?
     */
    readonly "taxLiabilityReversed": boolean | null;

    /**
     * Tax schema.
     */
    get "taxSchemaRef"(): ApiObjectReference | null;
    set "taxSchemaRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Taxes.
     */
    "taxes": Array<DocumentTax> | null;

    /**
     * Line texts.
     */
    "texts": Array<DocumentText> | null;

    /**
     * Total of the document price changes [gross, net].
     */
    readonly "totalDocumentPriceModifier": number | null;

    /**
     * unit gross Volume in cubic meters
     */
    readonly "totalGrossVolumeInCubicMeters": number | null;

    /**
     * Total gross weight.
     */
    "totalGrossWeight": number | null;

    /**
     * Line total [gross, net], i.e. price * quantity less the line discounts.
     */
    readonly "totalLinePrice": number | null;

    /**
     * Total of the line price changes [gross, net].
     */
    readonly "totalLinePriceModifier": number | null;

    /**
     * Total net weight.
     */
    "totalNetWeight": number | null;

    /**
     * unit gross Volume in cubic meters
     */
    "unitGrossVolumeInCubicMeters": number | null;

    /**
     * Unit type.
     */
    get "unitType"(): UnitTypeReference | null;
    set "unitType"(value: (UnitTypeReference | Long) | null);

    /**
     * User defined as tax-free, takes precedence over the determined tax rate (purchase only)
     */
    "userDefinedTaxFree": boolean | null;

    /**
     * User defined tax rate, takes precedence over the determined tax rate (purchase only)
     */
    get "userDefinedTaxRateRef"(): ApiObjectReference | null;
    set "userDefinedTaxRateRef"(value: (ApiObjectReference | Long) | null);

    /**
     * User defined tax amount, takes precedence over the calculated tax amount (purchase only)
     */
    "userDefinedTaxValue": number | null;

    /**
     * User defined line total [gross, net], takes precedence over price * quantity minus line discounts (purchase only)
     */
    "userDefinedTotalLinePrice": number | null;

    /**
     * Product variant values.
     */
    readonly "variantValues": Array<ApiObjectReference> | null;

    /**
     * Tax amount.
     */
    readonly "vat": number | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Scanned code of the preprinted voucher card (VOUCHER_SALE of a voucher type with scanned codes only)
     */
    "voucherCode": string | null;

    /**
     * The affected voucher: for VOUCHER_REDEMPTION the one to redeem, for VOUCHER_SALE the issued or reserved one, or on return, credit note or cancellation the returned one
     */
    get "voucherRef"(): ApiObjectReference | null;
    set "voucherRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Voucher type to issue (VOUCHER_SALE only)
     */
    get "voucherTypeRef"(): ApiObjectReference | null;
    set "voucherTypeRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Warranty in months.
     */
    "warrantyInMonths": number | null;
}

export interface DocumentLineBooking {

    /**
     * Booked article.
     */
    readonly "articleRef": ApiObjectReference | null;

    /**
     * Was the batch selected automatically at the POS by the earliest best before date?
     */
    readonly "batchSelectedAutomatically": boolean | null;

    /**
     * Expiry date.
     */
    "expiryDate": ScriptingDate | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * Booked quantity.
     */
    "quantity": number;

    /**
     * Serial number 1.
     */
    "serialNumber1": string | null;

    /**
     * Serial number 2.
     */
    "serialNumber2": string | null;

    /**
     * Serial number (object).
     */
    get "serialNumberRef"(): ApiObjectReference | null;
    set "serialNumberRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Booked storage bin.
     */
    get "storageBinRef"(): ApiObjectReference;
    set "storageBinRef"(value: (ApiObjectReference | Long));

    /**
     * Unique Device Identifier (UDI)
     */
    "udi": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentLineCommission {

    /**
     * Comment.
     */
    "comment": string | null;

    /**
     * Basis of a percentage commission: net line value after or before the document discount
     */
    "commissionBasis": CommissionBasis | null;

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Origin.
     */
    "origin": DocumentCommissionOrigin;

    /**
     * Sales agent.
     */
    get "salesAgentAccountRef"(): ApiObjectReference;
    set "salesAgentAccountRef"(value: (ApiObjectReference | Long));

    /**
     * Commission percentage or value.
     */
    "value": number;

    /**
     * the currency-code IsoAlpha3
     */
    "valueCurrencyCode": string | null;

    /**
     * Commission type.
     */
    "valueType": ValueType;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentLineComponent {

    /**
     * Reference to the component article.
     */
    "articleId": Long | null;

    /**
     * Bookings for this component.
     */
    "bookings": Array<DocumentLineBooking> | null;

    /**
     * Custom fields.
     */
    "custom": EavDocumentlinecomponent | null;

    /**
     * Article description.
     */
    "description": string | null;

    /**
     * Fabrication details.
     */
    "fabricationDetail": DocumentLineComponentFabricationDetail | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Article name.
     */
    "name": string | null;

    /**
     * Quantity in picking.
     */
    "pickingQuantity": number | null;

    /**
     * Component position in the assembly.
     */
    "position": number | null;

    /**
     * Unit price.
     */
    "price": number | null;

    /**
     * Quantity.
     */
    "quantity": number;

    /**
     * Delivered quantity.
     */
    "quantityCommitted": number | null;

    /**
     * Quantity per assembly.
     */
    "quantityPerAssemblyGroup": number | null;

    /**
     * Serial type.
     */
    readonly "serialType": ArticleSerialType | null;

    /**
     * Reference to the component in the source Document.
     */
    "sourceDocumentLineComponentId": Long | null;

    /**
     * Component texts.
     */
    "texts": Array<DocumentText> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentLineComponentFabricationDetail {

    /**
     * Custom field.
     */
    "custom": EavFabricationlinecomponent | null;

    /**
     * Deviating production costs.
     */
    "deviatingUnitPrice": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Use for the serial number inheritance.
     */
    "serialInheritanceComponent": boolean;

    /**
     * Source container article for the material transfer.
     */
    "sourceBundleArticleRef": ProductArticleRef | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentLineCostDistribution {

    /**
     * Distributed amount in base currency.
     */
    readonly "amount": number | null;

    /**
     * Distribution method applied on booking.
     */
    readonly "appliedMethod": CostDistributionMethod | null;

    /**
     * Basis of the target line: its value in base currency, its gross weight, its gross volume in cubic meters or its quantity.
     */
    readonly "basis": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * The target line was assigned by the user and not determined on booking.
     */
    readonly "manuallyAssigned": boolean;

    /**
     * The share is booked as purchase price correction onto a goods receipt and affects the average purchase price. False if the target line has no goods receipt.
     */
    readonly "stockBooked": boolean;

    /**
     * Article name of the purchase line the costs are distributed onto.
     */
    readonly "targetArticleName": string | null;

    /**
     * Article number of the purchase line the costs are distributed onto.
     */
    readonly "targetArticleNumber": string | null;

    /**
     * Document of the purchase line the costs are distributed onto.
     */
    readonly "targetDocumentRef": ApiObjectReference | null;

    /**
     * Purchase line the costs are distributed onto.
     */
    get "targetLineRef"(): ApiObjectReference;
    set "targetLineRef"(value: (ApiObjectReference | Long));

    /**
     * Value date of the cost booking.
     */
    readonly "valueDate": ScriptingDate | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentLineFabricationBookedComponent {

    /**
     * Article identifier.
     */
    "articleId": Long | null;

    /**
     * Article description.
     */
    "description": string | null;

    /**
     * Article name.
     */
    "name": string | null;

    /**
     * Article number.
     */
    "number": string | null;

    /**
     * Quantity used.
     */
    "quantity": number | null;

    /**
     * Serial number.
     */
    get "serialNumberRef"(): ApiObjectReference | null;
    set "serialNumberRef"(value: (ApiObjectReference | Long) | null);
}

export interface DocumentLineFabricationComponent {

    /**
     * Component article.
     */
    "componentArticleRef": ProductArticleRef;

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Deviating production costs.
     */
    "deviatingUnitPrice": number | null;

    /**
     * Deviating product unit.
     */
    get "deviatingUnitRef"(): UnitTypeReference | null;
    set "deviatingUnitRef"(value: (UnitTypeReference | Long) | null);

    /**
     * Basis for inheriting the serial number.
     */
    "forSerialInheritance": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label.
     */
    "name": string | null;

    /**
     * Position.
     */
    "position": number | null;

    /**
     * Quantity.
     */
    "quantity": number;

    /**
     * Source container article for the material transfer.
     */
    "sourceBundleArticleRef": ProductArticleRef | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentLineFabricationDetail {

    /**
     * Custom field.
     */
    "custom": EavFabricationline | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Quantity produced.
     */
    "quantityCommitted": number | null;

    /**
     * Quantity defective.
     */
    "quantityDefective": number | null;

    /**
     * Quantity completed.
     */
    "quantityFinished": number | null;

    /**
     * Quantity in quality assurance.
     */
    "quantityInQA": number | null;

    /**
     * Produced serial numbers.
     */
    "serialNumbers": Array<DocumentLineFabricationDetailSerialNumber> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentLineFabricationDetailSerialNumber {

    /**
     * Booked components.
     */
    "bookedComponents": Array<DocumentLineFabricationBookedComponent> | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Produced or planned quantity.
     */
    "quantity": number;

    /**
     * Actually produced quantity.
     */
    "quantityCommitted": number;

    /**
     * Quantity defective.
     */
    "quantityDefective": number | null;

    /**
     * Quantity completed.
     */
    "quantityFinished": number | null;

    /**
     * Quantity in quality assurance.
     */
    "quantityInQA": number | null;

    /**
     * Produced serial number.
     */
    "serialNumber": ArticleSerialNumber;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentLinePatchRequest {

    /**
     * Line fields to change, as a partial patch
     */
    "line": JsonNode;

    /**
     * additional parameters for transition
     */
    "parameters": Array<AdditionalParameter> | null;
}

export interface DocumentLinePosDetail {

    /**
     * Payment method balance before the withdrawal.
     */
    readonly "balanceBeforeWithdrawal": number | null;

    /**
     * External payment identifier of the payment to cancel (only for CANCEL).
     */
    "cancelledExternalPaymentId": string | null;

    /**
     * Can this payment line be removed from the document? False while the payment is still running or has already been executed successfully.
     */
    readonly "deletable": boolean;

    /**
     * Deposit or expense type.
     */
    "depositExpenseTypeId": Long | null;

    /**
     * Error message from the payment backend (only for a failed payment).
     */
    "externalPaymentErrorMessage": string | null;

    /**
     * External payment identifier for the connection to the payment backend.
     */
    "externalPaymentId": string | null;

    /**
     * External payment status.
     */
    "externalPaymentStatus": PosPaymentStatus | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Payment method.
     */
    "paymentMethodId": Long | null;

    /**
     * Payment operation type (PAYMENT, CANCEL, REFUND).
     */
    "paymentOperation": PosPaymentOperation | null;

    /**
     * Line type.
     */
    "posLineType": PosLineType | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Withdrawal to amount (mode BALANCE) — remaining amount that stays in the POS register.
     */
    readonly "withdrawToBalance": number | null;

    /**
     * Withdrawal amount (mode MANUAL).
     */
    readonly "withdrawalAmount": number | null;

    /**
     * Mode for the withdrawal at the cash closing.
     */
    readonly "withdrawalMode": CashJournalWithdrawalMode | null;
}

export interface DocumentLineRef {

    /**
     * Article number.
     */
    "articleNumber": string | null;

    /**
     * Document category.
     */
    "category": DocumentCategory | null;

    /**
     * Customer short label.
     */
    "displayName": string | null;

    /**
     * Document identifier.
     */
    "documentId": Long | null;

    /**
     * Document state.
     */
    "documentState": string | null;

    /**
     * Document type.
     */
    "documentType": string | null;

    /**
     * Document line identifier.
     */
    "id": Long;

    /**
     * Article name.
     */
    "name": string | null;

    /**
     * Document number.
     */
    "number": string | null;

    /**
     * Position number.
     */
    "position": number | null;

    /**
     * price per quantity [GROSS, NET]
     */
    "price": number | null;

    /**
     * quantity
     */
    "quantity": number | null;
}

export interface DocumentLineReturnDetail {

    /**
     * Customer share of a price reduction in percent (0-100). How much % of the saving is credited to the customer?
     */
    "customerShareOnReduction": number | null;

    /**
     * Customer share of a surcharge in percent (0-100). How much % of the surcharge does the customer pay?
     */
    "customerShareOnSurcharge": number | null;

    /**
     * Delivery method for the return (how the customer sends it back).
     */
    get "deliveryMethodRef"(): ApiObjectReference | null;
    set "deliveryMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Delivery term for the return (how the customer sends it back).
     */
    get "deliveryTermRef"(): ApiObjectReference | null;
    set "deliveryTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Reference to the replacement article (only for GOODS_EXCHANGE_*; default: the same article as in the document line).
     */
    get "goodsExchangeArticleRef"(): ApiObjectReference | null;
    set "goodsExchangeArticleRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Is a repair requested (only for GOODS_EXCHANGE_ITEM_GETS_SEND_BACK)?
     */
    "repairRequested": boolean | null;

    /**
     * Delivery method for the replacement shipment when transferred into a shipment or customer order.
     */
    get "replacementDeliveryMethodRef"(): ApiObjectReference | null;
    set "replacementDeliveryMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Delivery term for the replacement shipment when transferred into a shipment or customer order.
     */
    get "replacementDeliveryTermRef"(): ApiObjectReference | null;
    set "replacementDeliveryTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Return category.
     */
    "returnCategory": ReturnCategory | null;

    /**
     * Reference to the return cause.
     */
    get "returnCauseRef"(): ApiObjectReference | null;
    set "returnCauseRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Wait for the return before the goods replacement (only for GOODS_EXCHANGE_ITEM_GETS_SEND_BACK)?
     */
    "waitForReturnBeforeExchange": boolean | null;

    /**
     * Is this a warranty exchange (only for *_ITEM_GETS_SEND_BACK)?
     */
    "warrantyExchange": boolean | null;
}

export const enum DocumentLineType {
    ARTICLE_LINE = 'ARTICLE_LINE',
    ALTERNATIVE_POSITION = 'ALTERNATIVE_POSITION',
    LINK_POSITION = 'LINK_POSITION',
    OPTIONAL_POSITION = 'OPTIONAL_POSITION',
    TEXT_LINE = 'TEXT_LINE',
    SHIPPING_COST_LINE = 'SHIPPING_COST_LINE',
    SUBTOTAL = 'SUBTOTAL',
    POS = 'POS',
    ROUNDING_LINE = 'ROUNDING_LINE',
    OPEN_ITEM_SETTLEMENT = 'OPEN_ITEM_SETTLEMENT',
    ON_ACCOUNT_PAYMENT = 'ON_ACCOUNT_PAYMENT',
    VOUCHER_SALE = 'VOUCHER_SALE',
    VOUCHER_REDEMPTION = 'VOUCHER_REDEMPTION'
}

export interface DocumentPatchRequest {

    /**
     * Document fields to change as a partial patch.
     */
    "document": JsonNode;

    /**
     * additional parameters for transition
     */
    "parameters": Array<AdditionalParameter> | null;
}

export interface DocumentPosDetail {

    /**
     * Cash drawer.
     */
    get "cashDrawerRef"(): ApiObjectReference | null;
    set "cashDrawerRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Cash book.
     */
    get "cashJournalRef"(): ApiObjectReference | null;
    set "cashJournalRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Client serial number.
     */
    "clientSerialNumber": string | null;

    /**
     * External reference.
     */
    readonly "externalReference": string | null;

    /**
     * Fiscalization backend the document was created with.
     */
    readonly "fiscalizationBackendRef": ApiObjectReference | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * POS register.
     */
    get "posRegisterRef"(): ApiObjectReference | null;
    set "posRegisterRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Revision
     */
    "revision": number | null;

    /**
     * Signature.
     */
    "signature": string | null;

    /**
     * Signature counter.
     */
    "signatureCounter": Long | null;

    /**
     * Transaction end time.
     */
    "timeEnd": Long | null;

    /**
     * Transaction start time.
     */
    "timeStart": Long | null;

    /**
     * Transaction number.
     */
    "transactionNumber": Long | null;

    /**
     * TSS serial number.
     */
    "tssSerialNumber": string | null;

    /**
     * TSS signature.
     */
    "tssSignature": TssSignature | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Was this cash withdrawal created by the cash closing? Such a withdrawal cannot be cancelled on its own.
     */
    readonly "withdrawalFromClosing": boolean;
}

export interface DocumentPosPayment {

    /**
     * Amount.
     */
    "amount": number;

    /**
     * Payment method balance before the withdrawal (set by the backend).
     */
    readonly "balanceBeforeWithdrawal": number | null;

    /**
     * External payment identifier of the payment to cancel (only for CANCEL).
     */
    readonly "cancelledExternalPaymentId": string | null;

    /**
     * Can this payment line be removed from the document? False while the payment is still running or has already been executed successfully.
     */
    readonly "deletable": boolean;

    /**
     * Deposit or expense type.
     */
    get "depositExpenseTypeRef"(): ApiObjectReference | null;
    set "depositExpenseTypeRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Error message from the payment backend (only for a failed payment).
     */
    readonly "externalPaymentErrorMessage": string | null;

    /**
     * External payment identifier for the connection to the payment backend.
     */
    readonly "externalPaymentId": string | null;

    /**
     * External payment status.
     */
    readonly "externalPaymentStatus": PosPaymentStatus | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Payment operation type (PAYMENT, CANCEL, REFUND).
     */
    readonly "paymentOperation": PosPaymentOperation | null;

    /**
     * Line type.
     */
    "posLineType": PosLineType;

    /**
     * Payment method.
     */
    get "posPaymentMethodRef"(): ApiObjectReference | null;
    set "posPaymentMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Scanned code of the preprinted voucher card a POS return is refunded on, or the captured number of a redeemed foreign voucher
     */
    "voucherCode": string | null;

    /**
     * Redeemed voucher, voucher payments only; on a POS return the voucher that is credited
     */
    get "voucherRef"(): ApiObjectReference | null;
    set "voucherRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Voucher type of a voucher balance (final balance and withdrawal lines) or of a redeemed foreign voucher
     */
    get "voucherTypeRef"(): ApiObjectReference | null;
    set "voucherTypeRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Withdrawal to amount (mode BALANCE) — remaining amount that stays in the POS register.
     */
    "withdrawToBalance": number | null;

    /**
     * Withdrawal amount; in mode MANUAL provided by the user, in modes FULL/BALANCE/NONE calculated by the backend from the current balance.
     */
    "withdrawalAmount": number | null;

    /**
     * Mode for the withdrawal at the cash closing (only relevant for a CASH_FINAL_BALANCE line).
     */
    "withdrawalMode": CashJournalWithdrawalMode | null;
}

export interface DocumentPriceModifier {

    /**
     * Calculated modifier value in base currency.
     */
    "baseCalculatedValue": number | null;

    /**
     * Modifier value in base currency.
     */
    "baseValue": number | null;

    /**
     * calculated discount/surcharge
     */
    "calculatedValue": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * modifierType
     */
    "modifierType": PriceModifierType;

    /**
     * Name of modifier
     */
    "name": string | null;

    /**
     * ID of Source entity of price modifier
     */
    "sourceId": Long | null;

    /**
     * Source of price modifier
     */
    "sourceType": DocumentPriceModifier$PriceModifierSourceType | null;

    /**
     * Value
     */
    "value": number;

    /**
     * Type of value
     */
    "valueType": ValueType;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum DocumentPriceModifier$PriceModifierSourceType {
    CUSTOM = 'CUSTOM',
    PRODUCT = 'PRODUCT',
    DISCOUNT_GROUP = 'DISCOUNT_GROUP',
    PREDECESSOR_DOCUMENT = 'PREDECESSOR_DOCUMENT'
}

export const enum DocumentQualifier {
    SALE = 'SALE',
    PURCHASE = 'PURCHASE',
    COMMISSION = 'COMMISSION',
    SALES_CONTRACT = 'SALES_CONTRACT',
    PURCHASE_CONTRACT = 'PURCHASE_CONTRACT',
    POINT_OF_SALE = 'POINT_OF_SALE',
    FABRICATION = 'FABRICATION',
    RMA = 'RMA'
}

export interface DocumentRef {

    /**
     * Document category.
     */
    "category": DocumentCategory | null;

    /**
     * Document state.
     */
    "documentState": string | null;

    /**
     * Document type.
     */
    "documentType": string | null;

    /**
     * Unique identifier.
     */
    "id": Long;

    /**
     * Document number.
     */
    "number": string | null;
}

export const enum DocumentRounding {
    NONE = 'NONE',
    SWITZERLAND = 'SWITZERLAND'
}

export interface DocumentShippingCost {

    /**
     * Is this eligible for the payment discount?
     */
    "cashDiscountable": boolean | null;

    /**
     * Shipping costs.
     */
    "costs": number | null;

    /**
     * Article description.
     */
    "description": string | null;

    /**
     * Is this eligible for discount?
     */
    "discountable": boolean | null;

    /**
     * No shipping costs (free shipping).
     */
    "freeShipping": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Were the shipping costs entered manually?
     */
    "manualCosts": boolean;

    /**
     * Article name.
     */
    "name": string | null;

    /**
     * Purchase price.
     */
    "purchasePrice": number | null;

    /**
     * Taxes.
     */
    "taxes": Array<DocumentTax> | null;

    /**
     * Texts.
     */
    "texts": Array<DocumentText> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum DocumentSupplyType {
    GOODS = 'GOODS',
    SERVICES = 'SERVICES'
}

export const enum DocumentSupplyTypeOrigin {
    AUTOMATIC = 'AUTOMATIC',
    PREDECESSOR = 'PREDECESSOR',
    USER_DEFINED = 'USER_DEFINED'
}

export interface DocumentTax {

    /**
     * Gross amount in base currency.
     */
    "baseGrossAmount": number | null;

    /**
     * Tax amount in base currency.
     */
    "baseTaxValue": number | null;

    /**
     * Taxable amount in base currency.
     */
    "baseTaxableAmount": number | null;

    /**
     * gross amount
     */
    "grossAmount": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * internal calculation infos
     */
    "internalCalculationInfo": string | null;

    /**
     * Is this tax free?
     */
    "taxFree": boolean;

    /**
     * reference to tax rate
     */
    get "taxRateRef"(): ApiObjectReference | null;
    set "taxRateRef"(value: (ApiObjectReference | Long) | null);

    /**
     * tax type
     */
    "taxType": DocumentTaxType | null;

    /**
     * tax value
     */
    "taxValue": number | null;

    /**
     * taxable amount
     */
    "taxableAmount": number | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum DocumentTaxType {
    VAT = 'VAT',
    PARTS_TAX = 'PARTS_TAX'
}

export interface DocumentText {

    /**
     * if this attribute is used, the text is used as free-text
     */
    "content": string | null;

    /**
     * Removed and should therefore no longer be shown.
     */
    "deleted": boolean;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Is the content filled?
     */
    readonly "initialized": boolean | null;

    /**
     * The text stays in the document it was inserted or resolved in, but is not transferred into any further successor document.
     */
    "notTransferableIntoFurtherDocuments": boolean;

    /**
     * position relative to the product line OR Document. For usage within text-line, this position is irrelevant
     */
    "textPosition": TextPosition | null;

    /**
     * Text template.
     */
    get "textTemplateRef"(): ApiObjectReference | null;
    set "textTemplateRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Does this text remain after transfer into a subsequent document
     */
    "transferableIntoSubsequentDocuments": boolean;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

/**
 * Transfer-to-State-Request to process documents.
 */
export interface DocumentTransferToStateRequest {

    "copyTargetDocumentType": DocumentType | null;

    /**
     * Additional info to process the target document.
     */
    "document": RequestDocument | null;

    /**
     * ID of a document
     */
    "documentId": Long | null;

    /**
     * Additional parameters
     */
    "parameters": Array<AdditionalParameter> | null;

    /**
     * Transition to the desired target state
     */
    "transition": EDocumentTransition | null;
}

/**
 * Transfer-to-type request for documents
 */
export interface DocumentTransferToTypeRequest {

    /**
     * Whether the document should be copied (default: no)
     */
    "copyDocument": boolean;

    /**
     * ID of a document
     */
    "documentId": Long | null;

    /**
     * Additional parameters
     */
    "parameters": Array<AdditionalParameter> | null;

    /**
     * Desired target document type
     */
    "targetDocumentType": string | null;
}

export interface DocumentType {

    /**
     * Is this document type active?
     */
    "active": boolean | null;

    /**
     * associated category
     */
    "category": DocumentCategory;

    /**
     * Is this document type the default document type of its category?
     */
    "defaultTypeOfCategory": boolean | null;

    /**
     * follow up document types
     */
    readonly "followUpDocumentTypes": Array<DocumentTypeFollowUp> | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * unique key for this type (internal representation)
     */
    "key": string | null;

    /**
     * label/name of this type
     */
    "labels": Array<DocumentTypeLabel> | null;

    /**
     * Next document number.
     */
    readonly "nextNumber": string | null;

    /**
     * Assigned DMS document behavior.
     */
    "publishingPolicy": PublishingPolicy | null;

    /**
     * The business relation is mandatory.
     */
    "requiresBusinessRelationship": boolean;

    /**
     * Number range.
     */
    "sequencerConfiguration": SequencerConfiguration | null;

    /**
     * Reference to the document type in the DMS.
     */
    get "shelfDocumentTypeRef"(): ApiObjectReference | null;
    set "shelfDocumentTypeRef"(value: (ApiObjectReference | Long) | null);

    /**
     * May this type be used to create new documents?
     */
    "showForManualDocumentCreation": boolean;

    /**
     * Sort order.
     */
    "sortOrder": number | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentTypeFollowUp {

    /**
     * Is this successor document type active?
     */
    readonly "active": boolean | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * source type
     */
    get "sourceDocumentTypeRef"(): ApiObjectReference;
    set "sourceDocumentTypeRef"(value: (ApiObjectReference | Long));

    /**
     * target type
     */
    get "targetDocumentTypeRef"(): ApiObjectReference;
    set "targetDocumentTypeRef"(value: (ApiObjectReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentTypeLabel {

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * label/name of this type (for display)
     */
    "label": string;

    /**
     * label/name of this type (for printout)
     */
    "labelPrintout": string;

    /**
     * Language code
     */
    "languageCode": string;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface DocumentTypeState {

    /**
     * additional state information
     */
    "definition": DocumentTypeState$StateDefinition | null;

    /**
     * unique key for this state
     */
    "key": string;

    /**
     * label/name of this state
     */
    "label": string;
}

export const enum DocumentTypeState$StateDefinition {
    SELECTABLE_TYPES = 'SELECTABLE_TYPES',
    EDITABLE = 'EDITABLE',
    DELETED = 'DELETED'
}

export interface DocumentTypeTerm {

    /**
     * content
     */
    "content": string;

    /**
     * documentType
     */
    get "documentType"(): ApiObjectReference | null;
    set "documentType"(value: (ApiObjectReference | Long) | null);

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Language.
     */
    "languageCode": string;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum DropShippingPolicy {
    ANY = 'ANY',
    DROP_SHIPPING = 'DROP_SHIPPING',
    STORAGE = 'STORAGE',
    STORAGE_WITH_FALLBACK_TO_DROP_SHIPPING = 'STORAGE_WITH_FALLBACK_TO_DROP_SHIPPING'
}

export interface DummySerialNumberStockTransferApi {

    /**
     * Article.
     */
    "articleId": Long;

    /**
     * Booking date.
     */
    "bookDate": ScriptingDate | null;

    /**
     * Ignore expiry date on stock booking
     */
    "ignoreExpiryDateOnStockBooking": boolean;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * Picklist line component, if the booking takes place for it.
     */
    "picklistLineComponentId": Long | null;

    /**
     * Quantity.
     */
    "quantity": number;

    /**
     * Serial number.
     */
    "serialNumberId": Long | null;

    /**
     * Source storage bin.
     */
    "sourceStorageBinId": Long | null;

    /**
     * Source storage.
     */
    "sourceStorageId": Long;

    /**
     * Best-before or expiry date, if the article requires one.
     */
    "targetExpiryDate": ScriptingDate | null;

    /**
     * Valid serial number.
     */
    "targetSerialNumber": string | null;

    /**
     * Target storage bin.
     */
    "targetStorageBinId": Long | null;

    /**
     * Target storage.
     */
    "targetStorageId": Long;
}

export const enum ECrmPriorityType {
    CRITICAL = 'CRITICAL',
    NORMAL = 'NORMAL',
    LOW = 'LOW'
}

export const enum ECrmSpecialDocumentRefType {
    /**Regular document **/
    NONE = 'NONE',
    /**Quotation **/
    CUSTOMER_OFFER = 'CUSTOMER_OFFER',
    /**Order **/
    CUSTOMER_ORDER = 'CUSTOMER_ORDER',
    /**Billing document **/
    BILLING_DOCUMENT = 'BILLING_DOCUMENT'
}

export const enum ECrmType {
    /**Tasks **/
    TASK = 'TASK',
    /**Deals **/
    DEAL = 'DEAL',
    /**Projects **/
    PROJECT = 'PROJECT'
}

export const enum EDocumentCategory {
    CUSTOMER_OFFER = 'CUSTOMER_OFFER',
    CUSTOMER_ORDER = 'CUSTOMER_ORDER',
    CUSTOMER_DELIVERY_DOCUMENT = 'CUSTOMER_DELIVERY_DOCUMENT',
    CUSTOMER_INVOICE = 'CUSTOMER_INVOICE',
    CUSTOMER_PROFORMA_INVOICE = 'CUSTOMER_PROFORMA_INVOICE',
    CUSTOMER_DELIVERY_INVOICE = 'CUSTOMER_DELIVERY_INVOICE',
    CUSTOMER_DEPOSIT_INVOICE = 'CUSTOMER_DEPOSIT_INVOICE',
    CUSTOMER_DEPOSIT_INVOICE_CANCELLATION = 'CUSTOMER_DEPOSIT_INVOICE_CANCELLATION',
    CUSTOMER_PROGRESS_INVOICE = 'CUSTOMER_PROGRESS_INVOICE',
    CUSTOMER_PROGRESS_INVOICE_CANCELLATION = 'CUSTOMER_PROGRESS_INVOICE_CANCELLATION',
    CUSTOMER_PARTIAL_INVOICE = 'CUSTOMER_PARTIAL_INVOICE',
    CUSTOMER_PARTIAL_INVOICE_CANCELLATION = 'CUSTOMER_PARTIAL_INVOICE_CANCELLATION',
    CUSTOMER_FINAL_INVOICE = 'CUSTOMER_FINAL_INVOICE',
    CUSTOMER_FINAL_INVOICE_CANCELLATION = 'CUSTOMER_FINAL_INVOICE_CANCELLATION',
    CUSTOMER_CREDIT_NOTE_WITH_STOCK = 'CUSTOMER_CREDIT_NOTE_WITH_STOCK',
    CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK = 'CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK',
    CUSTOMER_INVOICE_CANCELLATION = 'CUSTOMER_INVOICE_CANCELLATION',
    CUSTOMER_DELIVERY_INVOICE_CANCELLATION = 'CUSTOMER_DELIVERY_INVOICE_CANCELLATION',
    CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK_CANCELLATION = 'CUSTOMER_CREDIT_NOTE_WITHOUT_STOCK_CANCELLATION',
    CUSTOMER_CREDIT_NOTE_WITH_STOCK_CANCELLATION = 'CUSTOMER_CREDIT_NOTE_WITH_STOCK_CANCELLATION',
    CUSTOMER_RETURN_ANNOUNCEMENT = 'CUSTOMER_RETURN_ANNOUNCEMENT',
    CUSTOMER_GOODS_RETURN = 'CUSTOMER_GOODS_RETURN',
    SUPPLIER_PRICE_REQUEST = 'SUPPLIER_PRICE_REQUEST',
    SUPPLIER_ORDER = 'SUPPLIER_ORDER',
    SUPPLIER_DELIVERY_DOCUMENT = 'SUPPLIER_DELIVERY_DOCUMENT',
    SUPPLIER_INVOICE = 'SUPPLIER_INVOICE',
    SUPPLIER_DELIVERY_INVOICE = 'SUPPLIER_DELIVERY_INVOICE',
    SUPPLIER_CREDIT_NOTE_WITH_STOCK = 'SUPPLIER_CREDIT_NOTE_WITH_STOCK',
    SUPPLIER_CREDIT_NOTE_WITHOUT_STOCK = 'SUPPLIER_CREDIT_NOTE_WITHOUT_STOCK',
    SUPPLIER_DEPOSIT_INVOICE = 'SUPPLIER_DEPOSIT_INVOICE',
    SUPPLIER_PROGRESS_INVOICE = 'SUPPLIER_PROGRESS_INVOICE',
    SUPPLIER_PARTIAL_INVOICE = 'SUPPLIER_PARTIAL_INVOICE',
    SUPPLIER_FINAL_INVOICE = 'SUPPLIER_FINAL_INVOICE',
    COMMISSION_SETTLEMENT = 'COMMISSION_SETTLEMENT',
    COMMISSION_SETTLEMENT_CANCELLATION = 'COMMISSION_SETTLEMENT_CANCELLATION',
    COMMISSION_STATEMENT = 'COMMISSION_STATEMENT',
    SUPPLIER_COMMISSION_CREDIT_NOTE = 'SUPPLIER_COMMISSION_CREDIT_NOTE',
    SUPPLIER_COMMISSION_CREDIT_NOTE_CANCELLATION = 'SUPPLIER_COMMISSION_CREDIT_NOTE_CANCELLATION',
    CUSTOMER_SUBSCRIPTION_CONTRACT = 'CUSTOMER_SUBSCRIPTION_CONTRACT',
    CUSTOMER_CALL_OFF_CONTRACT = 'CUSTOMER_CALL_OFF_CONTRACT',
    SUPPLIER_ORDER_CONTRACT = 'SUPPLIER_ORDER_CONTRACT',
    POS_CASH_JOURNAL_OPENING = 'POS_CASH_JOURNAL_OPENING',
    POS_CASH_RECEIPT = 'POS_CASH_RECEIPT',
    POS_RETURN_CASH_RECEIPT = 'POS_RETURN_CASH_RECEIPT',
    POS_CASH_JOURNAL_DEPOSIT = 'POS_CASH_JOURNAL_DEPOSIT',
    POS_CASH_JOURNAL_EXPENSE = 'POS_CASH_JOURNAL_EXPENSE',
    POS_CASH_JOURNAL_DEPOSIT_CANCELLATION = 'POS_CASH_JOURNAL_DEPOSIT_CANCELLATION',
    POS_CASH_JOURNAL_EXPENSE_CANCELLATION = 'POS_CASH_JOURNAL_EXPENSE_CANCELLATION',
    POS_CASH_JOURNAL_WITHDRAWAL = 'POS_CASH_JOURNAL_WITHDRAWAL',
    POS_CASH_JOURNAL_WITHDRAWAL_CANCELLATION = 'POS_CASH_JOURNAL_WITHDRAWAL_CANCELLATION',
    POS_CASH_JOURNAL_CLOSING = 'POS_CASH_JOURNAL_CLOSING',
    FABRICATION_ORDER = 'FABRICATION_ORDER'
}

export const enum EDocumentQualifier {
    SALE = 'SALE',
    PURCHASE = 'PURCHASE',
    COMMISSION = 'COMMISSION',
    POINT_OF_SALE = 'POINT_OF_SALE',
    SALES_CONTRACT = 'SALES_CONTRACT',
    PURCHASE_CONTRACT = 'PURCHASE_CONTRACT',
    FABRICATION = 'FABRICATION',
    RMA = 'RMA'
}

export const enum EDocumentTransition {
    /**Start editing **/
    BEGIN_EDITING = 'BEGIN_EDITING',
    /**Save **/
    END_EDITING = 'END_EDITING',
    /**Cancel editing **/
    CANCEL_EDITING = 'CANCEL_EDITING',
    /**Edit (for transferred document) **/
    EDIT_ACCEPTED = 'EDIT_ACCEPTED',
    /**Cancel editing (for transferred document) **/
    CANCEL_EDITING_ACCEPTED = 'CANCEL_EDITING_ACCEPTED',
    /**Save (for transferred document) **/
    SAVE_ACCEPTED = 'SAVE_ACCEPTED',
    /**Submit to invoice verification **/
    SUBMIT_TO_INVOICE_VERIFICATION = 'SUBMIT_TO_INVOICE_VERIFICATION',
    /**Approve invoice **/
    APPROVE_INVOICE = 'APPROVE_INVOICE',
    /**Reject invoice **/
    REJECT_INVOICE = 'REJECT_INVOICE',
    /**Create new version **/
    CREATE_NEW_VERSION = 'CREATE_NEW_VERSION',
    /**Transfer order to picking **/
    ORDER_IN_PICKING = 'ORDER_IN_PICKING',
    /**Reset order from picking **/
    ORDER_RESET_FROM_PICKING = 'ORDER_RESET_FROM_PICKING',
    /**Complete order **/
    ORDER_CLOSE_REMAINING = 'ORDER_CLOSE_REMAINING',
    /**Reopen order **/
    ORDER_REOPEN = 'ORDER_REOPEN',
    /**Dissolve document **/
    DISSOLVE = 'DISSOLVE',
    /**Cancel receipt **/
    CANCEL_POS_RECEIPT = 'CANCEL_POS_RECEIPT',
    /**Plan fabrication **/
    PLAN_FABRICATION = 'PLAN_FABRICATION',
    /**Remove fabrication from planning **/
    PLAN_OUT_FABRICATION = 'PLAN_OUT_FABRICATION',
    /**Start fabrication **/
    START_FABRICATION = 'START_FABRICATION',
    /**Cancel fabrication **/
    CANCEL_FABRICATION = 'CANCEL_FABRICATION',
    UPDATE_WHILE_IN_FABRICATION = 'UPDATE_WHILE_IN_FABRICATION',
    /**Pause fabrication **/
    PAUSE_FABRICATION = 'PAUSE_FABRICATION',
    /**Resume fabrication **/
    RESUME_FABRICATION = 'RESUME_FABRICATION',
    /**Finish fabrication **/
    COMPLETE_FABRICATION = 'COMPLETE_FABRICATION',
    /**Restart fabrication **/
    RESTART_FABRICATION = 'RESTART_FABRICATION',
    /**Start QA inspection **/
    START_FABRICATION_QA = 'START_FABRICATION_QA',
    START_PROCESSING_FABRICATION_QA = 'START_PROCESSING_FABRICATION_QA',
    PROCESSING_FABRICATION_QA = 'PROCESSING_FABRICATION_QA',
    FINISH_PROCESSING_FABRICATION_QA = 'FINISH_PROCESSING_FABRICATION_QA',
    /**Cancel QA inspection **/
    CANCEL_FABRICATION_QA = 'CANCEL_FABRICATION_QA',
    /**Complete QA inspection **/
    FINISH_FABRICATION_QA = 'FINISH_FABRICATION_QA',
    /**Complete fabrication **/
    FINISH_FABRICATION = 'FINISH_FABRICATION',
    /**Transfer customer order to fabrication order **/
    CUSTOMER_ORDER_TO_FABRICATION_ORDER = 'CUSTOMER_ORDER_TO_FABRICATION_ORDER'
}

export const enum EInvoiceValidationState {
    NOT_VALIDATED = 'NOT_VALIDATED',
    VALID = 'VALID',
    NOT_VALID = 'NOT_VALID'
}

export const enum ELinebreakType {
    CR_LF = 'CR_LF',
    CR = 'CR',
    LF = 'LF'
}

export const enum EN16931Origin {
    FROM_BILLING_ADDRESS = 'FROM_BILLING_ADDRESS',
    FROM_DEFAULT_ADDRESS = 'FROM_DEFAULT_ADDRESS',
    FROM_ACCOUNT_PARAMS = 'FROM_ACCOUNT_PARAMS',
    FROM_BUSINESS_RELATION = 'FROM_BUSINESS_RELATION',
    USER_DEFINED = 'USER_DEFINED'
}

export const enum EN16931Profile {
    ZUGFERD = 'ZUGFERD',
    XRECHNUNG = 'XRECHNUNG',
    NO_EN_PROFILE = 'NO_EN_PROFILE',
    NO_EINVOICE = 'NO_EINVOICE'
}

export const enum EOutputType {
    /**Preview output **/
    PREVIEW = 'PREVIEW',
    /**Output to the printer **/
    PRINT = 'PRINT',
    /**File export in a selectable format **/
    FILE_EXPORT = 'FILE_EXPORT',
    /**Output as e-mail **/
    MAIL = 'MAIL',
    /**Output as user message **/
    USER_MESSAGE = 'USER_MESSAGE',
    /**Stored in DMS only **/
    DMS_ONLY = 'DMS_ONLY',
    /**Triggers priority-based rule selection **/
    SYSTEM = 'SYSTEM'
}

export const enum EScriptingAuthenticationType {
    BASIC_AUTH = 'BASIC_AUTH',
    BEARER_TOKEN = 'BEARER_TOKEN'
}

export const enum EShelfDocumentDeletionState {
    NOT_YET = 'NOT_YET',
    PREPARE_DELETE = 'PREPARE_DELETE',
    FILE_DELETED = 'FILE_DELETED',
    MANUALLY_RETAIN = 'MANUALLY_RETAIN'
}

export const enum EWorkflowInstanceState {
    /**Created **/
    CREATED = 'CREATED',
    /**In progress **/
    IN_PROCESS = 'IN_PROCESS',
    /**Completed successfully **/
    COMPLETED_SUCCESSFULLY = 'COMPLETED_SUCCESSFULLY',
    /**Failed **/
    COMPLETED_WITH_FAILURE = 'COMPLETED_WITH_FAILURE',
    /**Erroneous **/
    ERRONEOUS = 'ERRONEOUS',
    /**Aborted after crash **/
    ABORTED_CRASHED = 'ABORTED_CRASHED',
    /**Aborted manually **/
    ABORTED_MANUALLY = 'ABORTED_MANUALLY',
    /**Crashed **/
    CRASHED = 'CRASHED',
    /**Waiting **/
    WAITING = 'WAITING',
    /**Interrupted **/
    INTERRUPTED = 'INTERRUPTED'
}

export const enum ExcessCallOffRule {
    NOT_ALLOWED = 'NOT_ALLOWED',
    WITH_WARNING = 'WITH_WARNING',
    WITHOUT_CHECK = 'WITHOUT_CHECK'
}

export const enum ExchangeRateOrigin {
    AUTOMATIC = 'AUTOMATIC',
    AUTOMATIC_FOR_CURRENT_DATE = 'AUTOMATIC_FOR_CURRENT_DATE',
    USER_DEFINED = 'USER_DEFINED'
}

/**
 * Shipping costs of an externally created document including the supplied taxes
 */
export interface ExternalDocumentShippingCost {

    /**
     * ID of the shipping cost article
     */
    "articleId": Long | null;

    /**
     * Gross amount of the shipping costs
     */
    "grossAmount": number | null;

    /**
     * Net amount of the shipping costs
     */
    "netAmount": number | null;

    /**
     * ID of the tax rate (only for taxable documents)
     */
    "taxRateId": Long | null;

    /**
     * Tax type (default: VAT)
     */
    "taxType": DocumentTaxType | null;

    /**
     * Tax amount (only for taxable documents)
     */
    "taxValue": number | null;
}

/**
 * Line of an externally created document including the supplied taxes
 */
export interface ExternalDocumentWithTaxesLine {

    /**
     * ID of the article
     */
    "articleId": Long | null;

    /**
     * Gross line amount
     */
    "grossAmount": number | null;

    /**
     * Net line amount
     */
    "netAmount": number | null;

    /**
     * Net unit price
     */
    "price": number | null;

    /**
     * Quantity
     */
    "quantity": number | null;

    /**
     * ID of the tax rate (only for taxable documents)
     */
    "taxRateId": Long | null;

    /**
     * Tax type (default: VAT)
     */
    "taxType": DocumentTaxType | null;

    /**
     * Tax amount (only for taxable documents)
     */
    "taxValue": number | null;
}

/**
 * Details for importing an externally created document
 */
export interface ExternalDocumentWithTaxesRequest {

    /**
     * ID of the account
     */
    "accountId": Long | null;

    /**
     * Billing mode (gross/net)
     */
    "billingType": BillingType | null;

    /**
     * Custom fields of the document
     */
    "custom": JsonNode | null;

    /**
     * Document date
     */
    "documentDate": ScriptingDate | null;

    /**
     * Key of the document type
     */
    "documentTypeKey": string | null;

    /**
     * Identifier of the transaction in the external system
     */
    "externalIdentifier": string | null;

    /**
     * Document number of the external system
     */
    "externalNumber": string | null;

    /**
     * Document lines including the supplied taxes
     */
    "lines": Array<ExternalDocumentWithTaxesLine> | null;

    /**
     * Shipping costs as a separate shipping cost line
     */
    "shippingCost": ExternalDocumentShippingCost | null;

    /**
     * VAT ID of the recipient (e.g. for a tax-exempt intra-community delivery)
     */
    "taxIdentificationNumber": string | null;

    /**
     * Taxable? true = with taxes, false = tax-exempt (no tax lines). null = take the tax status from the customer master data.
     */
    "taxable": boolean | null;
}

export interface FabricationComponentForProduction {

    /**
     * Serial number identifier.
     */
    "articleSerialNumberId": Long | null;

    /**
     * Component identifier.
     */
    "documentLineComponentId": Long;

    /**
     * Quantity to use.
     */
    "quantity": number;

    /**
     * Serial number to produce the component is used for.
     */
    "serialNumberId": Long | null;
}

export interface FabricationDefectiveRequest {

    /**
     * Should a new line be created for reproducing the defective articles?
     */
    "createLineForReproduction": boolean;

    /**
     * Quantity that is (no longer) defective.
     */
    "quantity": number | null;

    /**
     * Serial numbers that are (no longer) defective.
     */
    "serialNumberIdsWithQuantity": Array<SerialNumberWithQuantityApi> | null;
}

export const enum FabricationOfComponents {
    NEVER = 'NEVER',
    COMPLETELY_IF_NECESSARY = 'COMPLETELY_IF_NECESSARY',
    REQUIRED_QUANTITY_IF_NECESSARY = 'REQUIRED_QUANTITY_IF_NECESSARY',
    ALWAYS = 'ALWAYS'
}

export interface FabricationProduceRequest {

    /**
     * Confirm the material automatically.
     */
    "autoCommitComponents": boolean;

    /**
     * Material to use for the fabrication.
     */
    "componentsForProduction": Array<FabricationComponentForProduction> | null;

    /**
     * Identifier of the line to produce.
     */
    "documentLineId": Long;

    /**
     * Quantity to produce.
     */
    "quantity": number;

    /**
     * Serial numbers to produce.
     */
    "serialNumbers": Array<FabricationSerialNumber> | null;
}

export interface FabricationRemainingComponent {

    /**
     * Article.
     */
    get "articleRef"(): ApiObjectReference | null;
    set "articleRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Component identifier.
     */
    "documentLineComponentId": Long | null;

    /**
     * Serial number to produce the component belongs to.
     */
    "lineSerialNumber": ArticleSerialNumber | null;

    /**
     * Open quantity.
     */
    "quantity": number | null;

    /**
     * Serial type.
     */
    "serialType": ArticleSerialType | null;
}

export interface FabricationRevertRequest {

    /**
     * Cancel the material automatically.
     */
    "autoRevertComponents": boolean;

    /**
     * Material to cancel.
     */
    "componentsToRevert": Array<FabricationComponentForProduction> | null;

    /**
     * Identifier of the line to cancel.
     */
    "documentLineId": Long;

    /**
     * Quantity to cancel.
     */
    "quantity": number;

    /**
     * Serial numbers to cancel.
     */
    "serialNumbers": Array<FabricationSerialNumber> | null;
}

export interface FabricationSerialNumber {

    /**
     * Best-before or expiry date.
     */
    "expiryDate": ScriptingDate | null;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * Deviating quantity for lots.
     */
    "quantity": number | null;

    /**
     * Serial number 1.
     */
    "serialNumber1": string | null;

    /**
     * Serial number 2.
     */
    "serialNumber2": string | null;

    /**
     * Identifier of the serial number to produce (only for the targeted production of serial numbers that are already defined).
     */
    "serialNumberId": Long | null;
}

export const enum FabricationSerialNumberLabelingType {
    QUERY_ON_START = 'QUERY_ON_START',
    QUERY_ON_FINISH = 'QUERY_ON_FINISH',
    INHERITANCE = 'INHERITANCE',
    AUTOMATICALLY_ON_START = 'AUTOMATICALLY_ON_START',
    AUTOMATICALLY_ON_FINISH = 'AUTOMATICALLY_ON_FINISH'
}

export interface Group {

    /**
     * Is the group active?
     */
    "active": boolean | null;

    /**
     * Description of this Group
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label of this Group
     */
    "label": string;

    /**
     * roles associated with this group
     */
    "roles": Array<ApiObjectReference> | null;

    /**
     * users associated with this group
     */
    readonly "users": Array<ApiObjectReference> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

/**
 * Data to import
 */
export interface ImportDataMap {
}

export interface JsonNode {
}

export const enum LanguageCodeOrigin {
    FROM_DELIVERY_ADDRESS = 'FROM_DELIVERY_ADDRESS',
    FROM_BILLING_ADDRESS = 'FROM_BILLING_ADDRESS',
    FROM_DEFAULT_ADDRESS = 'FROM_DEFAULT_ADDRESS',
    FROM_RETURN_DELIVERY_ADDRESS = 'FROM_RETURN_DELIVERY_ADDRESS',
    FROM_MY_COMPANY = 'FROM_MY_COMPANY'
}

export const enum ListingState {
    DISABLED = 'DISABLED',
    NEED_SYNCHRONIZE = 'NEED_SYNCHRONIZE',
    QUEUED_FOR_SYNCHRONIZE = 'QUEUED_FOR_SYNCHRONIZE',
    SYNCHRONIZED = 'SYNCHRONIZED',
    ERRONEOUS = 'ERRONEOUS',
    NEED_DELETION = 'NEED_DELETION',
    QUEUED_FOR_DELETION = 'QUEUED_FOR_DELETION'
}

export interface LocalizedTextTemplateContent {

    /**
     * Text
     */
    "content": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Text language.
     */
    "languageCodeIsoAlpha2": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface MetaInfo {

    /**
     * Created At Timestamp
     */
    readonly "createdAt": ScriptingDateTime | null;

    /**
     * TenantUser-Identifier of the creator
     */
    readonly "createdFrom": Long | null;

    /**
     * Last Updated AT Timestamp
     */
    readonly "updatedAt": ScriptingDateTime | null;

    /**
     * TenantUser-Identifier of most recent updater
     */
    readonly "updatedFrom": Long | null;
}

export interface OpenItem {

    /**
     * account
     */
    readonly "account": ApiObjectReference | null;

    /**
     * Balance.
     */
    readonly "balance": number | null;

    /**
     * whether this open item is balanced, partially paid or open
     */
    readonly "balanceState": OpenItemBalanceState | null;

    /**
     * balanced date of this open item (calculated)
     */
    readonly "balancedDate": ScriptingDate | null;

    /**
     * Open amount (balance) in base currency.
     */
    "baseBalance": number | null;

    /**
     * Open item base currency (ISO-A3).
     */
    "baseCurrencyCode": string | null;

    /**
     * Agreed deposit amount in base currency.
     */
    "baseDepositPaymentAmount": number | null;

    /**
     * Total of the deductions (payment discount etc.) in base currency.
     */
    "baseSumDiscount": number | null;

    /**
     * Total of the invoice amounts eligible for the payment discount in base currency.
     */
    "baseSumDiscountableAmount": number | null;

    /**
     * Total of the dunning fees and interest in base currency.
     */
    "baseSumDunnings": number | null;

    /**
     * General fees in base currency.
     */
    "baseSumFee": number | null;

    /**
     * Total of the payments in base currency.
     */
    "baseSumPayments": number | null;

    /**
     * Total sum of the invoice amounts in base currency.
     */
    "baseSumTotalAmount": number | null;

    /**
     * Original payment term.
     */
    get "basisPaymentTermRef"(): ApiObjectReference | null;
    set "basisPaymentTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Booking to a supplier or a customer for manual open items.
     */
    readonly "bookingAccountType": OpenItem$BookingAccountType | null;

    /**
     * Can this open item be reopened?
     */
    "canBeReopened": boolean;

    /**
     * Comment.
     */
    "comment": string | null;

    /**
     * Credit note.
     */
    readonly "creditNote": ApiObjectReference | null;

    /**
     * Open item currency (ISO-A3).
     */
    "currencyCode": string | null;

    /**
     * Deposit invoice.
     */
    readonly "depositInvoice": ApiObjectReference | null;

    /**
     * is the agreed deposit payed?
     */
    readonly "depositPayed": boolean;

    /**
     * agreed Deposit payment amount
     */
    readonly "depositPaymentAmount": number | null;

    /**
     * agreed Deposit payment date
     */
    readonly "depositPaymentDate": ScriptingDate | null;

    /**
     * Dunning block.
     */
    "dunningBlock": boolean;

    /**
     * Number of dunning lines or dunnings for this open item.
     */
    readonly "dunningCount": number | null;

    /**
     * Dunning level.
     */
    readonly "dunningLevel": number | null;

    /**
     * Dunning state.
     */
    "dunningState": OpenItemDunningState | null;

    /**
     * Currency exchange rate against the base currency.
     */
    "exchangeRate": number | null;

    /**
     * External open item number.
     */
    readonly "externalNumber": string | null;

    /**
     * Payment reference from an external system
     */
    readonly "externalPaymentReference": string | null;

    /**
     * The full amount of the payment
     */
    readonly "fullPaymentAmount": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * invoice
     */
    readonly "invoice": ApiObjectReference | null;

    /**
     * Open item number.
     */
    readonly "number": string | null;

    /**
     * order
     */
    readonly "order": ApiObjectReference | null;

    /**
     * Original due date.
     */
    readonly "originalPaymentDueDate": ScriptingDate | null;

    /**
     * Currently valid amount to be paid.
     */
    readonly "paymentAmount": number | null;

    /**
     * Payment block.
     */
    "paymentBlock": boolean;

    /**
     * Origin of the payment block, empty as long as there is no payment block.
     */
    readonly "paymentBlockOrigin": PaymentBlockOrigin | null;

    /**
     * How many days are given for using the first discount rule
     */
    readonly "paymentDays1": number | null;

    /**
     * How many days are given for using the second discount rule
     */
    readonly "paymentDays2": number | null;

    /**
     * Due period in days.
     */
    "paymentDaysNet": number | null;

    /**
     * How much discount can be given for speedy payment, rule 1
     */
    readonly "paymentDiscount1": number | null;

    /**
     * Payment discount amount 1.
     */
    "paymentDiscount1Amount": number | null;

    /**
     * Due date (payment discount 1).
     */
    readonly "paymentDiscount1DueDate": ScriptingDate | null;

    /**
     * How much discount can be given for speedy payment, rule 2
     */
    readonly "paymentDiscount2": number | null;

    /**
     * Payment discount amount 2.
     */
    "paymentDiscount2Amount": number | null;

    /**
     * Due date (payment discount 2).
     */
    readonly "paymentDiscount2DueDate": ScriptingDate | null;

    /**
     * Origin of the payment discount values (days and percentages).
     */
    "paymentDiscountOrigin": PaymentDiscountOrigin | null;

    /**
     * Due date.
     */
    "paymentDueDate": ScriptingDate | null;

    /**
     * The kind of payment
     */
    readonly "paymentKind": OpenItem$OpenItemPaymentKind | null;

    /**
     * Payment method.
     */
    get "paymentMethodRef"(): ApiObjectReference | null;
    set "paymentMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Payment plan.
     */
    "paymentPlan": OpenItemPaymentPlan | null;

    /**
     * Payment state.
     */
    "paymentState": OpenItemPaymentState | null;

    /**
     * Payment template.
     */
    get "paymentTemplateRef"(): ApiObjectReference | null;
    set "paymentTemplateRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Country code of the performance country (ISO Alpha-3, settable externally when no document is present).
     */
    "performanceCountryCode": string | null;

    /**
     * Performance date (settable externally when no document is present).
     */
    "performanceDate": ScriptingDate | null;

    /**
     * Payment purpose.
     */
    "purpose": string | null;

    /**
     * Does this open item belong to accounts payable or accounts receivable
     */
    readonly "qualifier": OpenItem$OpenItemQualifier | null;

    /**
     * free payments
     */
    readonly "records": Array<OpenItemRecord> | null;

    /**
     * how should a refund be done?
     */
    "refundType": OpenItem$OpenItemRefundType | null;

    /**
     * Country code of the country of origin (ISO Alpha-3, settable externally when no document is present).
     */
    "sourceCountryCode": string | null;

    /**
     * Invoice amount eligible for the payment discount.
     */
    readonly "sumDiscountableAmount": number | null;

    /**
     * Total of the dunning fees and interest.
     */
    readonly "sumDunnings": number | null;

    /**
     * General fees.
     */
    readonly "sumFee": number | null;

    /**
     * Total of the booked payments.
     */
    readonly "sumPayments": number | null;

    /**
     * Invoice amount.
     */
    readonly "sumTotalAmount": number | null;

    /**
     * List of tags
     */
    "tags": Array<TagDto> | null;

    /**
     * Performance tax situation (settable externally when no document is present).
     */
    "taxPerformanceLocation": TaxPerformanceLocationType | null;

    /**
     * Tax rate (settable externally when no document is present).
     */
    get "taxRateRef"(): ApiObjectReference | null;
    set "taxRateRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Tax state (settable externally when no document is present).
     */
    "taxState": TaxStateType | null;

    /**
     * Value date.
     */
    "valueDate": ScriptingDate | null;

    /**
     * Value date, read-only.
     */
    "valueDateReadOnly": boolean;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum OpenItem$BookingAccountType {
    CUSTOMER = 'CUSTOMER',
    SUPPLIER = 'SUPPLIER'
}

export const enum OpenItem$OpenItemPaymentKind {
    PREPAYMENT = 'PREPAYMENT',
    PAYMENT = 'PAYMENT'
}

export const enum OpenItem$OpenItemQualifier {
    PAYABLE = 'PAYABLE',
    RECEIVABLE = 'RECEIVABLE'
}

export const enum OpenItem$OpenItemRefundType {
    DISBURSE = 'DISBURSE',
    OFFSET_LATER = 'OFFSET_LATER'
}

export const enum OpenItemBalanceState {
    OPEN = 'OPEN',
    PARTIALLY_BALANCED = 'PARTIALLY_BALANCED',
    BALANCED = 'BALANCED',
    OVERPAID = 'OVERPAID'
}

export const enum OpenItemDunningState {
    IN_DUNNING = 'IN_DUNNING',
    NO_DUNNING = 'NO_DUNNING',
    DUNNING_PAID = 'DUNNING_PAID',
    DUNNING_PARTIALLY_PAID = 'DUNNING_PARTIALLY_PAID',
    DUNNING_OVERPAID = 'DUNNING_OVERPAID'
}

export interface OpenItemPaymentPlan {

    /**
     * Active.
     */
    "active": boolean | null;

    /**
     * Amount.
     */
    "amount": number | null;

    /**
     * Amount in base currency.
     */
    "baseAmount": number | null;

    /**
     * Payment plan base currency (ISO-A3).
     */
    "baseCurrencyCode": string | null;

    /**
     * Payment plan currency (ISO-A3).
     */
    "currencyCode": string | null;

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Due date.
     */
    "dueDate": ScriptingDate | null;

    /**
     * Due date rule.
     */
    "dueDateCalculation": string | null;

    /**
     * End date.
     */
    "endDate": ScriptingDate | null;

    /**
     * Currency exchange rate against the base currency.
     */
    "exchangeRate": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Manual booking presets.
     */
    "manualRuleEntries": Array<PaymentPlanManualRule> | null;

    /**
     * Payment plan type.
     */
    "paymentPlanType": OpenItemPaymentPlan$PaymentPlanType | null;

    /**
     * Start date.
     */
    "startDate": ScriptingDate | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum OpenItemPaymentPlan$PaymentPlanType {
    RULE = 'RULE',
    MANUAL = 'MANUAL'
}

export const enum OpenItemPaymentState {
    NO_PAYMENT = 'NO_PAYMENT',
    PAYMENT_CREATED = 'PAYMENT_CREATED',
    PAYMENT_TRANSFERRED = 'PAYMENT_TRANSFERRED',
    PAYMENT_COMMITTED = 'PAYMENT_COMMITTED'
}

export interface OpenItemRecord {

    /**
     * company account bankdetails
     */
    readonly "accountBankdetailsRef": ApiObjectReference | null;

    /**
     * record amount
     */
    readonly "amount": number | null;

    /**
     * Bank account of the transaction.
     */
    readonly "bankAccountRef": ApiObjectReference | null;

    /**
     * Booking amount in base currency.
     */
    "baseAmount": number | null;

    /**
     * Open item base currency (ISO-A3).
     */
    "baseCurrencyCode": string | null;

    /**
     * Deduction amount in base currency.
     */
    "baseDiscountAmount": number | null;

    /**
     * Total amount eligible for the payment discount in base currency.
     */
    "baseDiscountableAmount": number | null;

    /**
     * Dunning fees in base currency.
     */
    "baseDunningFee": number | null;

    /**
     * Dunning interest in base currency.
     */
    "baseDunningInterest": number | null;

    /**
     * Total amount in base currency.
     */
    "baseTotalAmount": number | null;

    /**
     * ref to the financialBookingRecord
     */
    readonly "bookingRecordId": Long | null;

    /**
     * Booking type of the open item record (derived from the origin and the booking type).
     */
    readonly "bookingType": OpenItemRecord$BookingType | null;

    /**
     * Business transaction.
     */
    readonly "businessTransaction": ApiObjectReference | null;

    /**
     * comment
     */
    readonly "comment": string | null;

    /**
     * Open item currency (ISO-A3).
     */
    "currencyCode": string | null;

    /**
     * record discount amount
     */
    readonly "discountAmount": number | null;

    /**
     * record discountable amount
     */
    readonly "discountableAmount": number | null;

    /**
     * document 
     */
    readonly "document": ApiObjectReference | null;

    /**
     * Dunning level.
     */
    readonly "dunningLvl": number | null;

    /**
     * Currency exchange rate against the base currency.
     */
    "exchangeRate": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * locked
     */
    readonly "locked": boolean | null;

    /**
     * Process number that led to the booking.
     */
    readonly "number": string | null;

    /**
     * origin for this record
     */
    readonly "origin": OpenItemRecord$RecordOrigin | null;

    /**
     * payment-method 
     */
    readonly "paymentMethod": ApiObjectReference | null;

    /**
     * qualifier of open item
     */
    readonly "qualifier": OpenItemRecord$RecordQualifier | null;

    /**
     * record date
     */
    readonly "recordDate": ScriptingDate | null;

    /**
     * record reference number
     */
    readonly "recordReferenceNumber": string | null;

    /**
     * revertable
     */
    readonly "revertable": boolean | null;

    /**
     * Identifier of the record that cancelled this one.
     */
    readonly "revertedByRecordId": Long | null;

    /**
     * record total amount
     */
    readonly "totalAmount": number | null;

    /**
     * Amount in the currency of the assigned bank transaction, converted with the book exchange rate of the open item for foreign currencies.
     */
    readonly "transactionAmount": number | null;

    /**
     * Identifier of the transaction that caused this record.
     */
    readonly "transactionId": Long | null;

    /**
     * bank transaction details
     */
    readonly "transactionRef": ApiObjectReference | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum OpenItemRecord$BookingType {
    PAYABLE = 'PAYABLE',
    RECEIVABLE = 'RECEIVABLE',
    PAYMENT_PAYABLE = 'PAYMENT_PAYABLE',
    PAYMENT_RECEIVABLE = 'PAYMENT_RECEIVABLE',
    PAYMENT_PAYABLE_DISSOLVED = 'PAYMENT_PAYABLE_DISSOLVED',
    PAYMENT_RECEIVABLE_DISSOLVED = 'PAYMENT_RECEIVABLE_DISSOLVED',
    DUNNING_PAYABLE = 'DUNNING_PAYABLE',
    DUNNING_RECEIVABLE = 'DUNNING_RECEIVABLE',
    DUNNING_PAYABLE_DISSOLVED = 'DUNNING_PAYABLE_DISSOLVED',
    DUNNING_RECEIVABLE_DISSOLVED = 'DUNNING_RECEIVABLE_DISSOLVED'
}

export const enum OpenItemRecord$RecordOrigin {
    DOCUMENT = 'DOCUMENT',
    PAYMENT = 'PAYMENT',
    PAYMENT_DISSOLVED = 'PAYMENT_DISSOLVED',
    REIMBURSEMENT = 'REIMBURSEMENT',
    REIMBURSEMENT_DISSOLVED = 'REIMBURSEMENT_DISSOLVED',
    MANUAL_CLOSURE = 'MANUAL_CLOSURE',
    MANUAL_REOPENING = 'MANUAL_REOPENING',
    DUNNING = 'DUNNING',
    DUNNING_DISSOLVED = 'DUNNING_DISSOLVED',
    DUNNING_INTEREST_REVERSAL = 'DUNNING_INTEREST_REVERSAL',
    IMPORT = 'IMPORT',
    PAYMENT_PLAN = 'PAYMENT_PLAN',
    PAYMENT_PLAN_ENTRY = 'PAYMENT_PLAN_ENTRY',
    PAYMENT_IMPORT = 'PAYMENT_IMPORT',
    IMPORT_DUNNING = 'IMPORT_DUNNING',
    CLEARING = 'CLEARING',
    CLEARING_DISSOLVED = 'CLEARING_DISSOLVED',
    DEPOSIT = 'DEPOSIT',
    CREDIT_NOTE = 'CREDIT_NOTE',
    BALANCE_ADJUSTMENT = 'BALANCE_ADJUSTMENT',
    FEE = 'FEE',
    DUNNING_PAYMENT = 'DUNNING_PAYMENT',
    DUNNING_PAYMENT_DISSOLVED = 'DUNNING_PAYMENT_DISSOLVED',
    POS_PAYMENT = 'POS_PAYMENT',
    VOUCHER_PAYMENT = 'VOUCHER_PAYMENT',
    VOUCHER_PAYMENT_DISSOLVED = 'VOUCHER_PAYMENT_DISSOLVED'
}

export const enum OpenItemRecord$RecordQualifier {
    PAYABLE = 'PAYABLE',
    RECEIVABLE = 'RECEIVABLE',
    PAYMENT_RECEIVED = 'PAYMENT_RECEIVED',
    PAYMENT_SENT = 'PAYMENT_SENT',
    PAYMENT_RECEIVED_REVERTED = 'PAYMENT_RECEIVED_REVERTED',
    PAYMENT_SENT_REVERTED = 'PAYMENT_SENT_REVERTED',
    DUNNING_RECEIVABLE = 'DUNNING_RECEIVABLE',
    DUNNING_PAYABLE = 'DUNNING_PAYABLE',
    DUNNING_RECEIVABLE_REVERTED = 'DUNNING_RECEIVABLE_REVERTED',
    DUNNING_PAYABLE_REVERTED = 'DUNNING_PAYABLE_REVERTED'
}

export const enum OrderStackProcessingType {
    NO_PICKING = 'NO_PICKING',
    ACCORDING_TO_CRITERIA = 'ACCORDING_TO_CRITERIA',
    ONLY_FULL_ORDER = 'ONLY_FULL_ORDER',
    ONLY_FULL_ORDER_LINES = 'ONLY_FULL_ORDER_LINES',
    AVAILABLE_QUANTITIES = 'AVAILABLE_QUANTITIES',
    NO_PROCESSING = 'NO_PROCESSING',
    FULL_ORDER_LINES_MAX_TWO_PARTIAL_DELIVERIES = 'FULL_ORDER_LINES_MAX_TWO_PARTIAL_DELIVERIES',
    AVAILABLE_QUANTITIES_MAX_TWO_PARTIAL_DELIVERIES = 'AVAILABLE_QUANTITIES_MAX_TWO_PARTIAL_DELIVERIES',
    FULL_ORDER_LINES_MAX_THREE_PARTIAL_DELIVERIES = 'FULL_ORDER_LINES_MAX_THREE_PARTIAL_DELIVERIES',
    AVAILABLE_QUANTITIES_MAX_THREE_PARTIAL_DELIVERIES = 'AVAILABLE_QUANTITIES_MAX_THREE_PARTIAL_DELIVERIES',
    AVAILABLE_QUANTITIES_FINISH_ORDER = 'AVAILABLE_QUANTITIES_FINISH_ORDER'
}

/**
 * Response used by the script to override the resolved output behaviour
 */
export interface OutputModuleScriptingResponse {

    /**
     * Export format, required for outputType = FILE_EXPORT
     */
    "exportFormat": OutputTargetFormat | null;

    /**
     * Overrides the output locale as a language tag (e.g. "de" or "de-DE")
     */
    "outputLocale": string | null;

    /**
     * Number of copies to output, overrides output quantity from output rules
     */
    "outputQuantity": number | null;

    /**
     * Overrides the requested output type
     */
    "outputType": EOutputType | null;
}

export const enum OutputQueueRecipientEmbedded$DeliveryType {
    TO = 'TO',
    CC = 'CC',
    BCC = 'BCC'
}

export const enum OutputTargetFormat {
    XLSX = 'XLSX',
    PDF = 'PDF',
    HTML = 'HTML',
    JSON_RAW = 'JSON_RAW',
    REPORT_TEMPLATE = 'REPORT_TEMPLATE',
    INVOICE = 'INVOICE'
}

export const enum PaymentAdviceMode {
    NONE = 'NONE',
    ALWAYS = 'ALWAYS',
    ON_PURPOSE_OVERFLOW = 'ON_PURPOSE_OVERFLOW'
}

export const enum PaymentBlockOrigin {
    PARAMETER = 'PARAMETER',
    MANUAL = 'MANUAL',
    DOCUMENT_EDITING = 'DOCUMENT_EDITING'
}

export const enum PaymentDiscountOrigin {
    FROM_PAYMENT_TERM = 'FROM_PAYMENT_TERM',
    FROM_ACCOUNT = 'FROM_ACCOUNT',
    USER_DEFINED = 'USER_DEFINED'
}

export interface PaymentMethod {

    /**
     * Is this active?
     */
    "active": boolean | null;

    /**
     * Business transaction.
     */
    get "businessTransaction"(): ApiObjectReference | null;
    set "businessTransaction"(value: (ApiObjectReference | Long) | null);

    /**
     * Close the debtor open item?
     */
    "closeCustomerAccountType": boolean | null;

    /**
     * Close the payable open item?
     */
    "closePayable": boolean | null;

    /**
     * Close the receivable open item?
     */
    "closeReceivable": boolean | null;

    /**
     * Close the creditor open item?
     */
    "closeSupplierAccountType": boolean | null;

    /**
     * Additional days for the first direct debit.
     */
    "daysToAddForDirectDebit": number | null;

    /**
     * Additional days for the recurring direct debit.
     */
    "daysToAddForFollowup": number | null;

    /**
     * description
     */
    "description": string;

    /**
     * dunnable
     */
    "dunnable": boolean | null;

    /**
     * external Payment Id
     */
    "externalPaymentId": string | null;

    /**
     * Account used for factoring. Only allowed when the payment type is FACTORING.
     */
    get "factoringAccount"(): ApiObjectReference | null;
    set "factoringAccount"(value: (ApiObjectReference | Long) | null);

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * label for this payment method
     */
    "label": string;

    /**
     * Payment Type
     */
    "paymentType": BankPaymentType;

    /**
     * printDescription
     */
    "printDescription": string | null;

    /**
     * translations
     */
    "translations": Array<DocumentTypeTerm> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface PaymentPlanManualRule {

    /**
     * Amount.
     */
    "amount": number | null;

    /**
     * Amount in base currency.
     */
    "baseAmount": number | null;

    /**
     * Base currency (ISO-A3).
     */
    "baseCurrencyCode": string | null;

    /**
     * Currency (ISO-A3).
     */
    "currencyCode": string | null;

    /**
     * Due date.
     */
    "dueDate": ScriptingDate | null;

    /**
     * Currency exchange rate against the base currency.
     */
    "exchangeRate": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Already processed.
     */
    readonly "processed": boolean | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface PaymentTerm {

    /**
     * Is this active?
     */
    "active": boolean | null;

    /**
     * Is this considered for the credit limit?
     */
    "considerForCreditLimit": boolean;

    /**
     * description
     */
    "description": string;

    /**
     * Dunning block.
     */
    "dunningBlock": boolean;

    /**
     * external Payment Id
     */
    "externalPaymentId": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * label for this payment term
     */
    "label": string;

    /**
     * Days for Discount 1 
     */
    "paymentDays1": number;

    /**
     * Days for Discount 2 
     */
    "paymentDays2": number;

    /**
     * Days for net payment 
     */
    "paymentDaysNet": number;

    /**
     * Percent for Discount 1 
     */
    "paymentDiscount1": number | null;

    /**
     * Percent for Discount 2 
     */
    "paymentDiscount2": number | null;

    /**
     * payment type
     */
    "paymentType": PaymentType;

    /**
     * printDescription
     */
    "printDescription": string | null;

    /**
     * Payment term an invoice receives instead of an inherited prepayment or deposit term; must be a regular payment
     */
    get "remainingTermRef"(): ApiObjectReference | null;
    set "remainingTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * translations
     */
    "translations": Array<DocumentTypeTerm> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface PaymentTermRef {

    /**
     * Active.
     */
    readonly "active": boolean | null;

    /**
     * a short description
     */
    readonly "description": string | null;

    /**
     * Identifier
     */
    "id": Long;

    /**
     * a label
     */
    readonly "label": string | null;

    /**
     * payment type
     */
    "paymentType": PaymentType;
}

export const enum PaymentType {
    PREPAYMENT = 'PREPAYMENT',
    PAYMENT = 'PAYMENT',
    DEPOSIT = 'DEPOSIT'
}

export const enum PersonGenderType {
    MALE = 'MALE',
    FEMALE = 'FEMALE',
    ETC = 'ETC'
}

export interface PickTrolley {

    /**
     * The trolley currently belongs to this picklist.
     */
    readonly "currentPicklistId": Long | null;

    /**
     * Trolley description.
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * Barcode for selecting the trolley.
     */
    "identifier": string | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Trolley label.
     */
    "label": string;

    /**
     * Boxes belonging to this trolley.
     */
    "pickTrolleyBoxes": Array<PickTrolleyBox> | null;

    /**
     * The trolley belongs to this pick trolley group.
     */
    get "pickTrolleyGroupRef"(): ApiObjectReference | null;
    set "pickTrolleyGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Picklist templates that can be used to create picklists for the trolley on the mobile device.
     */
    "picklistTemplateRefs": Array<ApiObjectReference> | null;

    /**
     * User processing the picklist.
     */
    readonly "processedByUserRef": ApiObjectReference | null;

    /**
     * Trolley status.
     */
    readonly "state": PickTrolleyState | null;

    /**
     * Storage bin this pick trolley is assigned to.
     */
    "storageBinRef": StorageBinRef | null;

    /**
     * Trolley type.
     */
    "type": PickTrolleyType | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface PickTrolleyBox {

    /**
     * Document currently being picked.
     */
    "currentDocumentId": Long | null;

    /**
     * Box description.
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * Barcode for selecting the box.
     */
    "identifier": string | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Box label.
     */
    "label": string;

    /**
     * The box belongs to this pick trolley.
     */
    "pickTrolleyId": Long;

    /**
     * Box status.
     */
    readonly "state": PickTrolleyBoxState | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum PickTrolleyBoxState {
    NOT_ACTIVE = 'NOT_ACTIVE',
    AVAILABLE = 'AVAILABLE',
    RESERVED_FOR_ORDER = 'RESERVED_FOR_ORDER',
    IN_PICKING = 'IN_PICKING',
    READY_FOR_PACKING = 'READY_FOR_PACKING',
    READY_FOR_SHIPPING = 'READY_FOR_SHIPPING',
    WAITING_FOR_DELIVERY_DOCUMENT_AND_SHIPPING_LABEL = 'WAITING_FOR_DELIVERY_DOCUMENT_AND_SHIPPING_LABEL',
    WAITING_FOR_DELIVERY_DOCUMENT = 'WAITING_FOR_DELIVERY_DOCUMENT',
    WAITING_FOR_SHIPPING_LABEL = 'WAITING_FOR_SHIPPING_LABEL'
}

export const enum PickTrolleyState {
    NOT_ACTIVE = 'NOT_ACTIVE',
    AVAILABLE = 'AVAILABLE',
    CONTAINS_GOODS = 'CONTAINS_GOODS',
    RESERVED_FOR_PICKLIST = 'RESERVED_FOR_PICKLIST',
    IN_PICKING = 'IN_PICKING',
    PAUSED_IN_PICKING = 'PAUSED_IN_PICKING',
    READY_FOR_PACKING = 'READY_FOR_PACKING',
    IN_PACKING = 'IN_PACKING',
    PAUSED_IN_PACKING = 'PAUSED_IN_PACKING',
    READY_FOR_SHIPPING = 'READY_FOR_SHIPPING',
    WAITING_FOR_SHIPPING_DOCUMENTS = 'WAITING_FOR_SHIPPING_DOCUMENTS'
}

export const enum PickTrolleyType {
    FREE_COLLECTION = 'FREE_COLLECTION',
    FOR_ROLLING_ORDER_PICKING = 'FOR_ROLLING_ORDER_PICKING',
    FOR_CONSOLIDATION = 'FOR_CONSOLIDATION'
}

export const enum PickingArticleProcessing {
    FREE = 'FREE',
    SCAN_ONCE = 'SCAN_ONCE',
    SCAN_ALWAYS = 'SCAN_ALWAYS'
}

export const enum PickingDeviatingQuantity {
    ALLOW_ONLY_ORDERED_QUANTITY = 'ALLOW_ONLY_ORDERED_QUANTITY',
    ALLOW_MINOR_QUANTITY = 'ALLOW_MINOR_QUANTITY',
    ALLOW_OVER_DELIVERY = 'ALLOW_OVER_DELIVERY',
    ALLOW_DEVIATING_QUANTITY = 'ALLOW_DEVIATING_QUANTITY'
}

export const enum PickingType {
    FAST_ORDER_PICKING = 'FAST_ORDER_PICKING',
    SINGLE_ORDER_PICKING = 'SINGLE_ORDER_PICKING',
    WMS_LITE_SINGLE_ORDER_PICKING = 'WMS_LITE_SINGLE_ORDER_PICKING',
    COLLECTIVE_ORDER_PICKING = 'COLLECTIVE_ORDER_PICKING',
    ROLLING_ORDER_PICKING = 'ROLLING_ORDER_PICKING',
    CONSOLIDATION = 'CONSOLIDATION',
    REPLENISHMENT = 'REPLENISHMENT',
    FABRICATION = 'FABRICATION',
    REPAIR_AND_SERVICE = 'REPAIR_AND_SERVICE',
    MISSING_GOODS_PICKING = 'MISSING_GOODS_PICKING',
    INCORRECTLY_PICKED_GOODS = 'INCORRECTLY_PICKED_GOODS'
}

export interface Picklist {

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Picklist lines.
     */
    "lines": Array<PicklistLine>;

    /**
     * Picklist number.
     */
    "number": string;

    /**
     * Time the picking process was finished.
     */
    "pickingFinishedAt": ScriptingDateTime | null;

    /**
     * Time the picking process was started.
     */
    "pickingStartedAt": ScriptingDateTime | null;

    /**
     * User performing the picking process.
     */
    get "pickingUserRef"(): ApiObjectReference | null;
    set "pickingUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Picklist status.
     */
    "state": PicklistState;

    /**
     * Target storage for the replenishment.
     */
    readonly "targetStorageRef": ApiObjectReference | null;

    /**
     * Template used to create the picklist.
     */
    "usedTemplate": PicklistTemplate | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface PicklistLine {

    /**
     * Article.
     */
    "articleRef": ProductArticleRef;

    /**
     * Bookings for this line.
     */
    "bookings": Array<PicklistLineBooking> | null;

    /**
     * Line components, if this line is an assembly.
     */
    "components": Array<PicklistLineComponent> | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Line type.
     */
    "lineType": PicklistLineType;

    /**
     * Pick box this line is to be picked with.
     */
    get "pickTrolleyBoxRef"(): ApiObjectReference | null;
    set "pickTrolleyBoxRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Line quantity.
     */
    "quantity": number;

    /**
     * Picked line quantity.
     */
    "quantityCollected": number | null;

    /**
     * Packed line quantity.
     */
    "quantityPacked": number | null;

    /**
     * Source document identifier.
     */
    "sourceDocumentId": Long;

    /**
     * Source document line identifier.
     */
    "sourceDocumentLineId": Long;

    /**
     * Line status.
     */
    "state": PicklistLineState;

    /**
     * Storage.
     */
    get "storageRef"(): ApiObjectReference;
    set "storageRef"(value: (ApiObjectReference | Long));

    /**
     * Target document identifier.
     */
    "targetDocumentId": Long | null;

    /**
     * Target document line identifier.
     */
    "targetDocumentLineId": Long | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface PicklistLineBooking {

    /**
     * Booking preset?
     */
    "preset": boolean;

    /**
     * Quantity to book (picked).
     */
    "quantity": number;

    /**
     * Quantity to book (packed).
     */
    "quantityPacked": number;

    /**
     * Serial number.
     */
    "serialNumber": ArticleSerialNumber | null;

    /**
     * Storage bin display name.
     */
    readonly "storageBinDisplayName": string | null;

    /**
     * Identifier of the storage bin booked to.
     */
    "storageBinId": Long;
}

export interface PicklistLineComponent {

    /**
     * Deviating article name.
     */
    readonly "articleAlternativeName": string | null;

    /**
     * Article description.
     */
    readonly "articleDescription": string | null;

    /**
     * Article identifier.
     */
    "articleId": Long;

    /**
     * Article name.
     */
    readonly "articleName": string | null;

    /**
     * Article number.
     */
    readonly "articleNumber": string | null;

    /**
     * Bookings for this component.
     */
    "bookings": Array<PicklistLineBooking> | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Picklist line identifier.
     */
    "picklistLineId": Long;

    /**
     * Component position in the assembly.
     */
    "position": number;

    /**
     * Line quantity.
     */
    "quantity": number;

    /**
     * Picked line quantity.
     */
    "quantityCollected": number | null;

    /**
     * Packed line quantity.
     */
    "quantityPacked": number | null;

    /**
     * Quantity per assembly (if the picklist line is an assembly).
     */
    "quantityPerAssemblyGroup": number | null;

    /**
     * Component identifier of the source document line.
     */
    "sourceDocumentLineComponentId": Long;

    /**
     * Component identifier of the target document line.
     */
    "targetDocumentLineComponentId": Long | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum PicklistLineState {
    IN_CREATION = 'IN_CREATION',
    CREATED = 'CREATED',
    NEWLY_ADDED = 'NEWLY_ADDED',
    PICKED = 'PICKED',
    NEWLY_ADDED_AND_PICKED = 'NEWLY_ADDED_AND_PICKED',
    WAITING_FOR_SHIPPING_DOCUMENTS = 'WAITING_FOR_SHIPPING_DOCUMENTS',
    CANCELLED = 'CANCELLED',
    FINISHED = 'FINISHED'
}

export const enum PicklistLineType {
    ARTICLE = 'ARTICLE',
    ASSEMBLY_GROUP = 'ASSEMBLY_GROUP'
}

export const enum PicklistScriptType {
    CONNECT_PICK_BOXES_TO_PICKLIST_LINE = 'CONNECT_PICK_BOXES_TO_PICKLIST_LINE'
}

export const enum PicklistState {
    IN_CREATION = 'IN_CREATION',
    CREATED = 'CREATED',
    PAUSED_IN_PICKING = 'PAUSED_IN_PICKING',
    IN_PICKING = 'IN_PICKING',
    PICKED = 'PICKED',
    PAUSED_IN_PACKING = 'PAUSED_IN_PACKING',
    IN_PACKING = 'IN_PACKING',
    CANCELLED = 'CANCELLED',
    FINISHED = 'FINISHED'
}

export interface PicklistTemplate {

    /**
     * Is Template active?
     */
    readonly "active": boolean | null;

    /**
     * Is this a default template?
     */
    "defaultTemplate": boolean;

    /**
     * Template description.
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Template name.
     */
    "label": string;

    /**
     * Options for selecting orders for the picklist.
     */
    "orderSelectionOptions": PicklistTemplate$OrderSelectionOptions | null;

    /**
     * Picking type.
     */
    "pickingType": PickingType;

    /**
     * Options for creating the picklist.
     */
    "picklistCreationOptions": PicklistTemplate$PicklistCreationOptions | null;

    /**
     * Options for processing picklists.
     */
    "picklistProcessingOptions": PicklistTemplate$PicklistProcessingOptions | null;

    /**
     * Scripts for creating and processing picklists.
     */
    "picklistScripts": Map<PicklistScriptType, PicklistTemplate$PicklistScript> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface PicklistTemplate$DateRange {

    /**
     * The date range may be empty.
     */
    "allowEmpty": boolean;

    /**
     * Date from (optionally as a relative date).
     */
    "from": string | null;

    /**
     * Date to (optionally as a relative date).
     */
    "to": string | null;
}

export interface PicklistTemplate$OrderSelectionOptions {

    /**
     * Additional exists statements in VQL.
     */
    "additionalExistsStatementsInVql": Array<string> | null;

    /**
     * May only valid delivery methods be used?
     */
    "allowOnlyDefinedDeliveryMethods": boolean;

    /**
     * Alternative selection in VQL.
     */
    "alternativeSelectionInVql": string | null;

    /**
     * Selection by the confirmed delivery date range.
     */
    "confirmedDeliveryDateRange": PicklistTemplate$DateRange | null;

    /**
     * Selection by the delivery date range.
     */
    "deliveryDateRange": PicklistTemplate$DateRange | null;

    /**
     * Valid delivery methods.
     */
    "deliveryMethodRefs": Array<ApiObjectReference> | null;

    /**
     * Selection by the document date range.
     */
    "documentDateRange": PicklistTemplate$DateRange | null;

    /**
     * Document types of the document category "customer order".
     */
    "documentTypeRefs": Array<ApiObjectReference> | null;

    /**
     * Maximum number of articles per order.
     */
    "maxArticleCountPerOrder": number | null;

    /**
     * Only for single picking and consolidation: maximum number of orders to transfer. Applies to each picklist if createMultiplePicklists is set.
     */
    "maxOrderCount": Long | null;

    /**
     * Maximum order value.
     */
    "maxOrderValue": number | null;

    /**
     * Maximum shipping weight per order.
     */
    "maxShippingWeightPerOrder": number | null;

    /**
     * Maximum total volume per order (in cubic centimeters).
     */
    "maxTotalVolumePerOrderInCCM": number | null;

    /**
     * Minimum number of articles per order.
     */
    "minArticleCountPerOrder": number | null;

    /**
     * Only fully deliverable lines.
     */
    "onlyFullDeliverableOrderLines": boolean;

    /**
     * Only fully deliverable orders.
     */
    "onlyFullDeliverableOrders": boolean;

    /**
     * Identifier of the salesChannel considered in the selection.
     */
    "salesChannelId": Long | null;

    /**
     * Valid storage areas.
     */
    "storageAreaRefs": Array<ApiObjectReference> | null;
}

export interface PicklistTemplate$PicklistCreationOptions {

    /**
     * Only for consolidation, collective and fast picking: create as many picklists per run as needed to transfer all matching orders. The maximum number of orders then applies to each picklist.
     */
    "createMultiplePicklists": boolean;

    /**
     * Cycle for creating picklists (for background jobs, as a Quartz cron expression) (https://www.freeformatter.com/cron-expression-generator-quartz.html).
     */
    "cycleToCreatePicklistsCronExpression": string | null;

    /**
     * Template to use for creating picklists for quick picking.
     */
    get "fastOrderPickingTemplateToUseRef"(): ApiObjectReference | null;
    set "fastOrderPickingTemplateToUseRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Should picklists for the quick picking be created first?
     */
    "firstCreateFastOrderPickingPicklists": boolean;

    /**
     * Maximum number of picklist lines.
     */
    "maxPicklistLineCount": Long | null;

    /**
     * Maximum order line quantity for quick-picking picklists.
     */
    "maxQuantityOfOrderLineForFastOrderPicking": Long;

    /**
     * Pick trolley group to use.
     */
    get "orderPickingTrolleyGroupRef"(): ApiObjectReference | null;
    set "orderPickingTrolleyGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Pick trolley to use.
     */
    get "orderPickingTrolleyRef"(): ApiObjectReference | null;
    set "orderPickingTrolleyRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Which report group the picklist is printed with.
     */
    get "picklistOutputReportGroupRef"(): ApiObjectReference | null;
    set "picklistOutputReportGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Should the labels be printed automatically after the creation?
     */
    "printLabelsOnCreation": boolean;

    /**
     * Should the picklist be printed?
     */
    "printPicklist": boolean;

    /**
     * Sort the picklist lines by route position.
     */
    "sortByRoutePosition": boolean;

    /**
     * For serial articles with an expiry or best-before date: predefine the oldest series in the picklist.
     */
    "specifySerialWithOldestExpiryDate": boolean;

    /**
     * Predefine the storage bins.
     */
    "specifyStorageBins": boolean;

    /**
     * Should all available pick trolleys be used?
     */
    "useAllAvailOrderPickingTrolleys": boolean;
}

export interface PicklistTemplate$PicklistProcessingOptions {

    /**
     * Allow collective confirmation.
     */
    "allowFullConfirmation": boolean;

    /**
     * Should articles without stock management be picked?
     */
    "allowPickingOfNonInventoryManagedArticles": boolean;

    /**
     * Should services be picked?
     */
    "allowPickingOfServiceArticles": boolean;

    /**
     * Is skipping lines allowed?
     */
    "allowSkipPosition": boolean;

    /**
     * Storage bins must be recorded despite a predefined value.
     */
    "alwaysRequireScanOfStorageBin": boolean;

    /**
     * Always show the delivery term in the dialogs.
     */
    "alwaysShowDeliveryMethod": boolean;

    /**
     * May articles be recorded only by scanning (or also by entering the article number)?
     */
    "articleScanRequirement": PickingArticleProcessing | null;

    /**
     * Pick assemblies as a whole.
     */
    "assemblyGroupAtOnce": boolean;

    /**
     * Confirm lots automatically when they are predefined or were already recorded during picking.
     */
    "autoDeterminationOfLots": boolean;

    /**
     * Automatic completion after the last article of the current order.
     */
    "autoPickingFinishAfterLastArticleInOrder": boolean;

    /**
     * Should the delivery documents be printed automatically after the picking is completed?
     */
    "autoPrintDeliveryDocument": boolean;

    /**
     * Should the parcel labels be printed automatically after the picking is completed?
     */
    "autoPrintShippingLabel": boolean;

    /**
     * Block exceeding the maximum parcel weight?
     */
    "blockIfMaximumPackageWeightIsExceeded": boolean;

    /**
     * Must processing errors first be confirmed manually by the user?
     */
    "confirmProcessingErrorsManually": boolean;

    /**
     * Picking of deviating quantities.
     */
    "deviatingQuantity": PickingDeviatingQuantity | null;

    /**
     * Perform an automatic action (e.g., stock transfer) after picking.
     */
    "executeAfterCommitActions": boolean;

    /**
     * Hide the target quantities in the dialogs?
     */
    "hideTargetQuantityInViews": boolean;

    /**
     * Should the labels be printed automatically when the picking is completed?
     */
    "printLabelAfterPicking": boolean;

    /**
     * Should the labels be printed automatically when the order is completed?
     */
    "printLabelOnCompleteOrder": boolean;

    /**
     * Should the labels be printed automatically during the recording?
     */
    "printLabelOnScan": boolean;

    /**
     * Only for consolidation: scan the delivery document and the shipping label to complete.
     */
    "scanDeliveryDocumentAndShippingLabelOnFinish": boolean;

    /**
     * Rolling picking and consolidation: during picking the box has to be confirmed by scanning after an article is scanned.
     */
    "scanPickTrolleyBoxToConfirmPickedArticle": boolean;

    /**
     * Show the shipping dialog on completion.
     */
    "showShippingFormOnPickingFinish": boolean;

    /**
     * Use the digital picklist: only the lines are shown in the frontend and confirmed by tapping or swiping.
     */
    "useDigitalPicklist": boolean;

    /**
     * Use pick and pack.
     */
    "usePickNPack": boolean;

    /**
     * Use the sales unit as the default quantity.
     */
    "useSalesUnit": boolean;
}

export interface PicklistTemplate$PicklistScript {

    /**
     * Is the script active?
     */
    "active": boolean;

    /**
     * Script source code.
     */
    "source": string | null;
}

/**
 * Writer for plain text without special formatting
 */
export interface PlainScriptingWriter {

    /**
     * Closes the writer and the associated data source
     * 
     */
    close(): void | null;

    /**
     * Appends the content to the content written so far
     * 
     * @param {string} content - Text to be written to the file
     */
    write(content: string): void | null;

    /**
     * Appends the content to the content written so far, followed by a line break
     * 
     * @param {string} content - Text to be written to the file
     */
    writeLine(content: string): void | null;
}

export const enum PosLineType {
    CASH_PAYMENT = 'CASH_PAYMENT',
    CASH_CHANGE = 'CASH_CHANGE',
    CARD_PAYMENT = 'CARD_PAYMENT',
    VOUCHER_PAYMENT = 'VOUCHER_PAYMENT',
    CASH_START_BALANCE = 'CASH_START_BALANCE',
    CASH_FINAL_BALANCE = 'CASH_FINAL_BALANCE',
    CASH_DEPOSIT = 'CASH_DEPOSIT',
    CASH_EXPENSE = 'CASH_EXPENSE',
    CASH_WITHDRAWAL = 'CASH_WITHDRAWAL'
}

export const enum PosPaymentOperation {
    PAYMENT = 'PAYMENT',
    CANCEL = 'CANCEL',
    REFUND = 'REFUND'
}

export const enum PosPaymentStatus {
    PENDING = 'PENDING',
    PROCESSING = 'PROCESSING',
    SUCCESSFUL = 'SUCCESSFUL',
    CANCELLED = 'CANCELLED',
    REJECTED = 'REJECTED'
}

export const enum PossibleUsingType {
    ACCOUNT = 'ACCOUNT',
    CRM_DEAL = 'CRM_DEAL',
    CRM_PROJECT = 'CRM_PROJECT',
    CRM_TASK = 'CRM_TASK'
}

export const enum PriceModifierType {
    DISCOUNT = 'DISCOUNT',
    SURCHARGE = 'SURCHARGE'
}

export interface PriceSelectionCriteria {

    /**
     * Account identifiers.
     */
    "accountIds": Array<Long> | null;

    /**
     * Article identifiers.
     */
    "articleIds": Array<Long> | null;

    /**
     * Date.
     */
    "date": ScriptingDate | null;

    /**
     * Consider the special offer price?
     */
    "noteSpecialOfferPrice": boolean | null;

    /**
     * Price group.
     */
    "priceGroupId": Long | null;

    /**
     * Product group.
     */
    "productGroupId": Long | null;

    /**
     * Qualifier.
     */
    "qualifier": ProductPriceQualifier | null;

    /**
     * Quantity.
     */
    "quantity": number | null;

    /**
     * Should only the default price be selected?
     */
    "selectOnlyDefaultPrice": boolean;
}

export interface Product {

    /**
     * All articles belonging to this product.
     */
    readonly "articleRefs": Array<ProductArticleRef> | null;

    /**
     * Options for calculating the availability.
     */
    "availabilityDetermination": ArticleAvailabilityDetermination | null;

    /**
     * Is this a container?
     */
    "bundle": boolean;

    /**
     * Product container schema.
     */
    readonly "bundleSchemaRef": ApiObjectReference | null;

    /**
     * Country code
     */
    "countryOfOrigin": CountryReference | null;

    /**
     * Customs tariff number.
     */
    "customsTariffNumber": string | null;

    /**
     * Expiry date type.
     */
    "expiryDateType": ArticleSerialExpiryDateType | null;

    /**
     * Fabrication serial number labeling type.
     */
    "fabricationSerialNumberLabelingType": FabricationSerialNumberLabelingType | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * A lot must be assigned when booking into a sales storage (for serial types LOT and BEST_BEFORE).
     */
    "lotOnlyRequiredWhenBookedToSalesStorage": boolean;

    /**
     * Main variant article.
     */
    get "mainVariantProductRef"(): ApiObjectReference | null;
    set "mainVariantProductRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Minimum remaining shelf life outgoing (days): minimum remaining shelf life in days an article must still have when sold.
     */
    "minimumRemainingDaysBeforeExpiryDateForGoodsIssued": number | null;

    /**
     * Minimum remaining shelf life incoming (days): minimum remaining shelf life in days an article must still have when booked into a sales storage.
     */
    "minimumRemainingDaysBeforeExpiryDateOnGoodsReceipt": number | null;

    /**
     * Region of origin.
     */
    get "regionOfOrigin"(): ApiObjectReference | null;
    set "regionOfOrigin"(value: (ApiObjectReference | Long) | null);

    /**
     * Serial number labeling type.
     */
    "serialNumberLabelingType": ArticleSerialNumberLabelingType | null;

    /**
     * Own number range for serial numbers.
     */
    "serialSequencerConfiguration": SequencerConfiguration | null;

    /**
     * Serial type.
     */
    "serialType": ArticleSerialType | null;

    /**
     * Product type.
     */
    "type": ProductType | null;

    /**
     * Should an own number range be used for the serial numbers?
     */
    "useSerialSequencerConfiguration": boolean | null;

    /**
     * Variant schema.
     */
    get "variantSchemaRef"(): ApiObjectReference | null;
    set "variantSchemaRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Variant values.
     */
    "variantValues": Array<VariantValueReference> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Warranty in months.
     */
    "warrantyInMonths": number | null;
}

export interface ProductArticleRef {

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Article identifier.
     */
    "id": Long | null;

    /**
     * Label.
     */
    "name": string | null;

    /**
     * Article number
     */
    "number": string | null;

    /**
     * Serial type.
     */
    "serialType": ArticleSerialType | null;

    /**
     * named unit of this article (piece, palette, container)
     */
    get "unit"(): UnitTypeReference;
    set "unit"(value: (UnitTypeReference | Long));
}

export interface ProductDiscount {

    /**
     * Main article this discount is valid for.
     */
    get "accessoryMainArticleRef"(): ApiObjectReference | null;
    set "accessoryMainArticleRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Account the discount is valid for.
     */
    get "accountRef"(): ApiObjectReference | null;
    set "accountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Product this discount is valid for.
     */
    get "articleRef"(): ApiObjectReference | null;
    set "articleRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Currency.
     */
    get "currencyRef"(): CurrencyReference | null;
    set "currencyRef"(value: (CurrencyReference | Long) | null);

    /**
     * Customer group.
     */
    get "customerGroupRef"(): ApiObjectReference | null;
    set "customerGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Discount group.
     */
    get "discountGroupRef"(): ApiObjectReference | null;
    set "discountGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Determines from which quantity this discount is valid.
     */
    "fromQuantity": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Manufacturer.
     */
    get "manufacturerRef"(): ApiObjectReference | null;
    set "manufacturerRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Discount name.
     */
    "modifierName": string | null;

    /**
     * Determines the discount type.
     */
    "modifierType": PriceModifierType | null;

    /**
     * Discount value.
     */
    "modifierValue": number | null;

    /**
     * Determines the discount value type (fixed or percentage).
     */
    "modifierValueType": ValueType | null;

    /**
     * Price group.
     */
    get "priceGroupRef"(): ApiObjectReference | null;
    set "priceGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Product group.
     */
    get "productGroupRef"(): ApiObjectReference | null;
    set "productGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Determines whether this is a sales or a purchase discount.
     */
    readonly "qualifier": ProductPriceQualifier | null;

    /**
     * Sales channel.
     */
    get "salesChannelRef"(): ApiObjectReference | null;
    set "salesChannelRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Special offer price.
     */
    "specialOfferPrice": boolean;

    /**
     * Sub-listing the discount is valid for. It must belong to the article and the sales channel of the discount; the article is mandatory then.
     */
    get "subListingRef"(): ApiObjectReference | null;
    set "subListingRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Supplier group.
     */
    get "supplierGroupRef"(): ApiObjectReference | null;
    set "supplierGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Valid from.
     */
    "validFrom": ScriptingDate | null;

    /**
     * Valid until.
     */
    "validUntil": ScriptingDate | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ProductGroup {

    /**
     * Is the product group active?
     */
    readonly "active": boolean | null;

    /**
     * Custom field.
     */
    "custom": EavProductgroup | null;

    /**
     * Customs tariff number.
     */
    "customsTariffNumber": string | null;

    /**
     * product group description
     */
    "description": string;

    /**
     * needed for data migration from third party applications
     */
    "externalReference": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * product group name
     */
    "label": string;

    /**
     * main product group
     */
    get "mainGroupRef"(): ApiObjectReference | null;
    set "mainGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Target trading margin.
     */
    "targetTradingMargin": number | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ProductMainGroup {

    /**
     * Is the main product group active?
     */
    readonly "active": boolean | null;

    /**
     * Custom field.
     */
    "custom": EavProductmaingroup | null;

    /**
     * Main product group description.
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Main product group.
     */
    "label": string;

    /**
     * Target trading margin.
     */
    "targetTradingMargin": number | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ProductPrice {

    /**
     * Main article this price is valid for.
     */
    get "accessoryMainArticleRef"(): ApiObjectReference | null;
    set "accessoryMainArticleRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Account the price is valid for.
     */
    get "accountRef"(): ApiObjectReference | null;
    set "accountRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Product this price is valid for.
     */
    get "articleRef"(): ApiObjectReference | null;
    set "articleRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Currency.
     */
    get "currencyRef"(): CurrencyReference | null;
    set "currencyRef"(value: (CurrencyReference | Long) | null);

    /**
     * Customer group.
     */
    get "customerGroupRef"(): ApiObjectReference | null;
    set "customerGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Determines from which quantity this price is valid.
     */
    "fromQuantity": number | null;

    /**
     * Gross price.
     */
    "grossPrice": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Manufacturer.
     */
    get "manufacturerRef"(): ApiObjectReference | null;
    set "manufacturerRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Surcharge value in the purchase price calculation.
     */
    "modifierValue": number | null;

    /**
     * Determines the surcharge type (fixed or percentage) in the purchase price calculation.
     */
    "modifierValueType": ValueType | null;

    /**
     * Net price.
     */
    "netPrice": number | null;

    /**
     * Price base.
     */
    "priceBase": ArticlePriceBase | null;

    /**
     * Price group.
     */
    get "priceGroupRef"(): ApiObjectReference | null;
    set "priceGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Product group.
     */
    get "productGroupRef"(): ApiObjectReference | null;
    set "productGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Purchase price for the calculation.
     */
    "purchasePriceSource": PurchasePriceSource | null;

    /**
     * Determines whether this is a sales or a purchase price.
     */
    readonly "qualifier": ProductPriceQualifier | null;

    /**
     * Sales channel.
     */
    get "salesChannelRef"(): ApiObjectReference | null;
    set "salesChannelRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Special offer price.
     */
    "specialOfferPrice": boolean;

    /**
     * Sub-listing the price is valid for. It must belong to the article and the sales channel of the price.
     */
    get "subListingRef"(): ApiObjectReference | null;
    set "subListingRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Supplier group.
     */
    get "supplierGroupRef"(): ApiObjectReference | null;
    set "supplierGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * VAT used for converting between net and gross.
     */
    readonly "usedTaxRate": TaxRate | null;

    /**
     * Valid from.
     */
    "validFrom": ScriptingDate | null;

    /**
     * Valid until.
     */
    "validUntil": ScriptingDate | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum ProductPriceOrigin {
    USER_DEFINED = 'USER_DEFINED',
    PRODUCT = 'PRODUCT',
    PREDECESSOR_DOCUMENT = 'PREDECESSOR_DOCUMENT',
    PICKLIST = 'PICKLIST',
    PACKING_STATION = 'PACKING_STATION',
    E_INVOICE = 'E_INVOICE'
}

export const enum ProductPriceQualifier {
    SALES = 'SALES',
    PURCHASE = 'PURCHASE'
}

export const enum ProductType {
    WITH_STOCK = 'WITH_STOCK',
    WITHOUT_STOCK = 'WITHOUT_STOCK',
    SERVICE_ARTICLE = 'SERVICE_ARTICLE',
    SERVICE_CONTINGENT = 'SERVICE_CONTINGENT',
    ASSEMBLY_GROUP = 'ASSEMBLY_GROUP',
    JUMBO = 'JUMBO',
    SHIPPING_COSTS = 'SHIPPING_COSTS',
    VARIANT_MAIN_ARTICLE = 'VARIANT_MAIN_ARTICLE'
}

export const enum PublishingPolicy {
    AUTOMATIC = 'AUTOMATIC',
    MANUAL = 'MANUAL'
}

export const enum PurchasePriceSource {
    NONE = 'NONE',
    AVERAGE = 'AVERAGE',
    MOST_RECENT = 'MOST_RECENT'
}

export interface RecommendedRetailPrice {

    /**
     * Reference to the article.
     */
    get "articleRef"(): ApiObjectReference;
    set "articleRef"(value: (ApiObjectReference | Long));

    /**
     * Country (ISO Alpha-2).
     */
    "countryCode": CountryReference | null;

    /**
     * Currency (ISO Alpha-3).
     */
    get "currencyCode"(): CurrencyReference;
    set "currencyCode"(value: (CurrencyReference | Long));

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Price.
     */
    "value": number;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum RegulationCode {
    FR = 'FR',
    LQ = 'LQ',
    EQ = 'EQ',
    LR = 'LR'
}

export const enum RegulationSet {
    ADR = 'ADR',
    IATA = 'IATA'
}

export interface RequestDocument {

    /**
     * account-id to create a new Document
     */
    "accountId": Long | null;

    /**
     * For internal use only: new lines for individually returned assembly components.
     */
    "assemblyComponentReturnsToAddOnTransfer": Array<AssemblyComponentReturnLine> | null;

    /**
     * billing type
     */
    "billingType": BillingType | null;

    /**
     * calculation mode
     */
    "calculationMode": CalculationMode | null;

    /**
     * Reason for the cancellation when creating a cash journal cancellation document.
     */
    get "cancellationReasonRef"(): ApiCreatableReference | null;
    set "cancellationReasonRef"(value: (ApiCreatableReference | Long) | null);

    /**
     * Cash drawer identifier (for POS).
     */
    "cashDrawerId": Long | null;

    /**
     * Contract details.
     */
    "contractDetail": DocumentContractDetail | null;

    /**
     * For internal use: the Document currency.
     */
    "currencyId": Long | null;

    /**
     * Schema custom fields.
     */
    "custom": EavDocument | null;

    /**
     * For internal use: the Documents default Storage
     */
    "defaultStorageId": Long | null;

    /**
     * Delivery approval of the document. If set, it overrides the delivery approval determined by the system.
     */
    "deliveryApproved": boolean | null;

    /**
     * For internal use: the Document delivery method.
     */
    "deliveryMethodId": Long | null;

    /**
     * For internal use: the Document delivery term.
     */
    "deliveryTermId": Long | null;

    /**
     * Deposit amount.
     */
    "depositPaymentAmount": number | null;

    /**
     * Document date.
     */
    "documentDate": ScriptingDate | null;

    /**
     * reference to the corresponding document in an external system
     */
    "externalId": string | null;

    /**
     * External document number.
     */
    "externalNumber": string | null;

    /**
     * Payment reference from an external system, e.g. the transaction id of the payment provider.
     */
    "externalPaymentReference": string | null;

    /**
     * Pick trolley identifier for the incoming goods (when incomingGoodsStorageBinId is null).
     */
    "incomingGoodsPickTrolleyId": Long | null;

    /**
     * Storage bin identifier for the incoming goods (when incomingGoodsPickTrolleyId is null).
     */
    "incomingGoodsStorageBinId": Long | null;

    /**
     * Document lines.
     */
    "lines": Array<RequestDocumentLine> | null;

    /**
     * location-id to create a new Document
     */
    "locationId": Long | null;

    /**
     * For internal use: the Document payment method.
     */
    "paymentMethodId": Long | null;

    /**
     * For internal use: the Document payment term.
     */
    "paymentTermId": Long | null;

    /**
     * For internal use: the Document performance country.
     */
    "performanceCountryId": Long | null;

    /**
     * Performance date.
     */
    "performanceDate": ScriptingDate | null;

    /**
     * Receipt details.
     */
    "posDetail": DocumentPosDetail | null;

    /**
     * One or more POS payments.
     */
    "posPayments": Array<DocumentPosPayment> | null;

    /**
     * POS register identifier (for POS).
     */
    "posRegisterId": Long | null;

    /**
     * Document discounts.
     */
    "priceModifiers": Array<RequestDocumentPriceModifier> | null;

    /**
     * Is this document processed by the picklist processing?
     */
    "processedByPicklistProcessing": boolean;

    /**
     * sales-channel-id to create a new Document
     */
    "salesChannelId": Long | null;

    /**
     * Default supplier when transferring from an order to supplier orders.
     */
    "supplierAccountId": Long | null;

    /**
     * target document type for document copy
     */
    "targetDocumentType": DocumentType | null;

    /**
     * Document header and footer texts.
     */
    "texts": Array<DocumentText> | null;
}

export interface RequestDocumentLine {

    /**
     * Article identifier of this line (optional).
     */
    "articleId": Long | null;

    /**
     * Bookings for this document line.
     */
    "bookings": Array<RequestDocumentLineBooking> | null;

    /**
     * Document line commission origin.
     */
    "commissionOrigin": DocumentCommissionOrigin | null;

    /**
     * Commissions for this document line.
     */
    "commissions": Array<RequestDocumentLineCommission> | null;

    /**
     * Document line contract details.
     */
    "contractDetail": DocumentContractDetail | null;

    /**
     * For internal use: the custom fields.
     */
    "custom": EavDocumentline | null;

    /**
     * Article description.
     */
    "description": string | null;

    /**
     * Whether the fabrication article is disassembled into its components on goods arrival (optional, overrides the value of the source line).
     */
    "disassemblyOnGoodsArrival": boolean | null;

    /**
     * Quantity of the fabrication article that is disassembled into its components on goods arrival (optional, overrides the value of the source line; empty means the whole line quantity).
     */
    "disassemblyQuantity": number | null;

    /**
     * Trigger the label printing for this line.
     */
    "doLabelPrint": boolean | null;

    /**
     * Is this drop shipping?
     */
    "dropShippingPolicy": DropShippingPolicy | null;

    /**
     * For internal use: the external article number.
     */
    "externalArticleNumber": string | null;

    /**
     * Reference to the corresponding line in an external system.
     */
    "externalId": string | null;

    /**
     * For internal use: the line number in the business partner's document.
     */
    "externalLineNumber": string | null;

    /**
     * Fabrication document details.
     */
    "fabricationDetail": RequestDocumentLineFabricationDetail | null;

    /**
     * Finance details.
     */
    "financeBooking": DocumentFinanceBooking | null;

    /**
     * Shall the storage of the source line be ignored?
     */
    "ignoreSourceLineStorage": boolean;

    /**
     * Pick trolley identifier for the incoming goods (when `incomingGoodsStorageBinId` is null).
     */
    "incomingGoodsPickTrolleyId": Long | null;

    /**
     * Storage bin identifier for the incoming goods (when `incomingGoodsPickTrolleyId` is null).
     */
    "incomingGoodsStorageBinId": Long | null;

    /**
     * Document line identifier in the current document.
     */
    "lineId": Long | null;

    /**
     * Line type.
     */
    "lineType": DocumentLineType | null;

    "mainArticleLinePosition": number | null;

    /**
     * Should the source line be marked as completed after a successful processing?
     */
    "markCompleted": boolean | null;

    /**
     * Article name.
     */
    "name": string | null;

    /**
     * Bundle article the received goods of this line are converted into (optional).
     */
    "onGoodsArrivalConvertIntoBundleArticleId": Long | null;

    /**
     * Performance date.
     */
    "performanceDate": ScriptingDate | null;

    /**
     * Document line receipt details.
     */
    "posDetail": DocumentLinePosDetail | null;

    /**
     * Article position number.
     */
    "positionOfArticleLine": number | null;

    /**
     * Price modifiers for this line (optional).
     */
    "priceModifiers": Array<RequestDocumentPriceModifier> | null;

    /**
     * Price origin.
     */
    "priceOrigin": ProductPriceOrigin | null;

    /**
     * Article price of this line (optional).
     */
    "productPrice": number | null;

    /**
     * Quantity to process in this transaction.
     */
    "quantity": number | null;

    /**
     * Referenced document line identifier (optional).
     */
    "refLineId": Long | null;

    /**
     * Document line return details.
     */
    "returnDetail": DocumentLineReturnDetail | null;

    /**
     * Note on the open item line - transferred into the open item comment on closing.
     */
    "settledOpenItemComment": string | null;

    /**
     * Identifier of the open item to settle (only for OPEN_ITEM_SETTLEMENT).
     */
    "settledOpenItemId": Long | null;

    /**
     * Shipping costs with conditions.
     */
    "shippingCostDetail": RequestDocumentLineShippingCostDetail | null;

    /**
     * Source document line identifier.
     */
    "sourceLineId": Long | null;

    /**
     * Storage identifier (optional).
     */
    "storageId": Long | null;

    /**
     * Required for converting a customer order / offer into a supplier order / offer.
     */
    "supplierAccountId": Long | null;

    /**
     * For internal use: the tax liability is reversed (reverse charge).
     */
    "taxLiabilityReversed": boolean | null;

    /**
     * For internal use: the tax rate in percent.
     */
    "taxPercent": number | null;

    /**
     * Texts for this line (optional).
     */
    "texts": Array<RequestDocumentText> | null;

    /**
     * Total line price (optional).
     */
    "totalLinePrice": number | null;

    /**
     * Scanned code of the preprinted voucher card (VOUCHER_SALE of a voucher type with scanned codes only)
     */
    "voucherCode": string | null;

    /**
     * The affected voucher: for VOUCHER_REDEMPTION the one to redeem, for VOUCHER_SALE on return, credit note or cancellation the returned one
     */
    "voucherId": Long | null;

    /**
     * Voucher type of the sales line (VOUCHER_SALE only)
     */
    "voucherTypeId": Long | null;
}

export interface RequestDocumentLineBooking {

    /**
     * Booked quantity.
     */
    "quantity": number;

    /**
     * Identifier of a serial number to book, if any.
     */
    "serialNumberId": Long | null;

    /**
     * Booked source DocumentLineComponent identifier.
     */
    "sourceComponentId": Long | null;

    /**
     * Identifier of the storage bin booked to.
     */
    "storageBinId": Long;
}

export interface RequestDocumentLineCommission {

    /**
     * Comment.
     */
    "comment": string | null;

    /**
     * Basis of a percentage commission: net line value after or before the document discount
     */
    "commissionBasis": CommissionBasis | null;

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Origin.
     */
    "origin": DocumentCommissionOrigin;

    /**
     * Sales agent.
     */
    "salesAgentAccountRef": Account;

    /**
     * Commission percentage or value.
     */
    "value": number;

    /**
     * Commission type.
     */
    "valueType": ValueType;
}

export interface RequestDocumentLineFabricationDetail {

    /**
     * Fill this only when the serial numbers are to be determined manually before the fabrication starts.
     */
    "fabricationSerialNumbers": Array<FabricationSerialNumber> | null;
}

export interface RequestDocumentLineShippingCostDetail {

    /**
     * No shipping costs (free shipping).
     */
    "freeShipping": boolean;

    /**
     * Were the shipping costs entered manually?
     */
    "manualCosts": boolean;

    /**
     * Purchase price in base currency.
     */
    "purchasePrice": number | null;
}

export interface RequestDocumentPriceModifier {

    /**
     * modifierName of this line
     */
    "modifierName": string | null;

    /**
     * type of this price modifier (discount/surcharge)
     */
    "modifierType": PriceModifierType;

    /**
     * modifierValue of this line
     */
    "modifierValue": number;

    /**
     * Source of price modifier
     */
    "sourceType": DocumentPriceModifier$PriceModifierSourceType | null;

    /**
     * value-type of modifier of this line
     */
    "valueType": ValueType;
}

export interface RequestDocumentText {

    /**
     * text content
     */
    "content": string | null;

    /**
     * The text stays in the document it was inserted or resolved in, but is not transferred into any further successor document.
     */
    "notTransferableIntoFurtherDocuments": boolean;

    /**
     * header or footer text
     */
    "textPosition": TextPosition | null;

    /**
     * Does this text remain after transfer into a subsequent document? If not set, it does not.
     */
    "transferableIntoSubsequentDocuments": boolean | null;
}

export const enum ReturnCategory {
    MONETARY_COMPENSATION_ITEM_STAYS_WITH_CUSTOMER = 'MONETARY_COMPENSATION_ITEM_STAYS_WITH_CUSTOMER',
    MONETARY_COMPENSATION_ITEM_GETS_SEND_BACK = 'MONETARY_COMPENSATION_ITEM_GETS_SEND_BACK',
    GOODS_EXCHANGE_ITEM_STAYS_WITH_CUSTOMER = 'GOODS_EXCHANGE_ITEM_STAYS_WITH_CUSTOMER',
    GOODS_EXCHANGE_ITEM_GETS_SEND_BACK = 'GOODS_EXCHANGE_ITEM_GETS_SEND_BACK',
    UNDECIDED = 'UNDECIDED'
}

export interface RevenueCalculation {

    /**
     * Purchase price.
     */
    readonly "productPurchasePrice": number | null;

    /**
     * Contribution margin (absolute).
     */
    readonly "revenue": number | null;

    /**
     * Contribution margin (percent).
     */
    readonly "revenueInPercent": number | null;

    /**
     * Net revenue.
     */
    readonly "salesValue": number | null;
}

export interface SalesAgent {

    /**
     * accounting number
     */
    "accountingNumber": string | null;

    /**
     * active true/false
     */
    readonly "active": boolean | null;

    /**
     * billing type
     */
    "billingType": AccountBillingType;

    /**
     * commission type of sales agent
     */
    "commissionType": SalesAgentCommissionType;

    /**
     * Only for commission type invoice: the commission of an invoice is settled in the month of its value date, without value date in the month of its document date
     */
    "considerValueDate": boolean;

    /**
     * currency code  IsoAlpha3
     */
    "currencyCode": string | null;

    /**
     * Custom fields.
     */
    "custom": EavSalesagent | null;

    /**
     * reference to the delivery method
     */
    get "deliveryMethodRef"(): ApiObjectReference;
    set "deliveryMethodRef"(value: (ApiObjectReference | Long));

    /**
     * reference to the delivery term
     */
    get "deliveryTermRef"(): ApiObjectReference;
    set "deliveryTermRef"(value: (ApiObjectReference | Long));

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * number of sales agent
     */
    "number": string | null;

    /**
     * reference to the payment method
     */
    get "paymentMethodRef"(): ApiObjectReference;
    set "paymentMethodRef"(value: (ApiObjectReference | Long));

    /**
     * reference to the payment term
     */
    get "paymentTermRef"(): ApiObjectReference;
    set "paymentTermRef"(value: (ApiObjectReference | Long));

    /**
     * country code performance country IsoAlpha3
     */
    "performanceCountryCode": string | null;

    /**
     * Document created by the commission run: settlement with open item or statement without open item, the sales agent then issues the invoice
     */
    "settlementVariant": CommissionSettlementVariant | null;

    /**
     * reference to the tax rate
     */
    get "taxRateRef"(): ApiObjectReference;
    set "taxRateRef"(value: (ApiObjectReference | Long));

    /**
     * is sales agent taxable
     */
    "taxable": boolean;

    /**
     * reference to the assigned user
     */
    get "userRef"(): ApiObjectReference | null;
    set "userRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum SalesAgentCommissionType {
    INVOICE = 'INVOICE',
    ORDER = 'ORDER',
    PAYMENT = 'PAYMENT'
}

export interface Scenario {

    /**
     * Scenario description.
     */
    "description": string | null;

    /**
     * Dimension definition.
     */
    "dimDefinitions": Array<ScenarioDimension> | null;

    /**
     * Fact and data definition.
     */
    "factDefinitions": Array<ScenarioFactDef> | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * Scenario identifier.
     */
    readonly "identifier": string | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Scenario description.
     */
    "label": string | null;

    /**
     * Data source the scenario distributes
     */
    "sourceType": Scenario$ScenarioSource | null;

    /**
     * Start date for the calculation (optional).
     */
    "startDate": ScriptingDate | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum Scenario$ScenarioSource {
    SALES_LINE = 'SALES_LINE',
    CONTRACT_MRR_FORECAST = 'CONTRACT_MRR_FORECAST',
    CONTRACT_BILLING = 'CONTRACT_BILLING',
    CONTRACT_MRR_WITH_ACTUALS = 'CONTRACT_MRR_WITH_ACTUALS'
}

export interface ScenarioActualValue {

    /**
     * Reference to a scenario dimension value.
     */
    get "dimValueRef"(): ApiObjectReference;
    set "dimValueRef"(value: (ApiObjectReference | Long));

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Reference to the LookupReference.
     */
    "referenceId": Long;

    /**
     * Reference to a ScenarioDimDef.
     */
    get "scenarioDimRef"(): ApiObjectReference;
    set "scenarioDimRef"(value: (ApiObjectReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;

    /**
     * Weighting.
     */
    "weight": number | null;
}

export interface ScenarioDimension {

    /**
     * Distribution key values.
     */
    "definedValues": Array<ScenarioDimensionValue> | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Distribution key - key or group.
     */
    "key": string;

    /**
     * Can several keys be used in the distribution?
     */
    "multiSelect": boolean | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ScenarioDimensionValue {

    /**
     * Is the value still active and selectable?
     */
    "active": boolean | null;

    /**
     * Is this the fallback value?
     */
    "fallback": boolean | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Value.
     */
    "label": string | null;

    /**
     * Sort order.
     */
    readonly "sortOrder": Long | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ScenarioFactDef {

    /**
     * Attribute type.
     */
    "attributeType": ScenarioFactDef$FactType;

    /**
     * Attribute name.
     */
    "factAttribute": string;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum ScenarioFactDef$FactType {
    DATE_DIM_FACT = 'DATE_DIM_FACT',
    LOOKUP_FACT = 'LOOKUP_FACT',
    DISTRIBUTE_FACT = 'DISTRIBUTE_FACT',
    DATA_FACT = 'DATA_FACT'
}

/**
 * Output request
 */
export interface ScriptOutputRequest {

    /**
     * Sets a free placeholder parameter, usable in the template as [(${arg$.<key>})]
     * 
     * @param {string} key - Name of the placeholder
     * @param {object} value - Value of the placeholder
     * @return {ScriptOutputRequest} 
     */
    arg(key: string, value: object | null): ScriptOutputRequest;

    /**
     * Adds a DMS document (by ID) as a mail attachment
     * 
     * @param {Long} shelfDocumentId - ID of the DMS document
     * @return {ScriptOutputRequest} 
     */
    attachDocument(shelfDocumentId: Long): ScriptOutputRequest;

    /**
     * Sets the export file name
     * 
     * @param {string} exportFilename - 
     * @return {ScriptOutputRequest} 
     */
    exportFilename(exportFilename: string | null): ScriptOutputRequest;

    /**
     * Sets the report group identifier
     * 
     * @param {string} groupIdentifier - 
     * @return {ScriptOutputRequest} 
     */
    groupIdentifier(groupIdentifier: string | null): ScriptOutputRequest;

    /**
     * Adds an email address and alias to the output
     * 
     * @param {string} emailAddress - Sets the email address
     * @param {string} alias - Sets the alias
     * @return {ScriptOutputRequest} 
     */
    mailRecipient(emailAddress: string, alias: string | null): ScriptOutputRequest;

    /**
     * adds an email address with alias and delivery type (TO, CC, BCC) to the output
     * 
     * @param {string} emailAddress - the email address
     * @param {string} alias - the alias
     * @param {OutputQueueRecipientEmbedded$DeliveryType} deliveryType - the delivery type: TO, CC or BCC
     * @return {ScriptOutputRequest} 
     */
    mailRecipient(emailAddress: string, alias: string | null, deliveryType: OutputQueueRecipientEmbedded$DeliveryType): ScriptOutputRequest | null;

    /**
     * Sets the output type to DMS storage only
     * 
     * @return {ScriptOutputRequest} 
     */
    outputDmsOnly(): ScriptOutputRequest;

    /**
     * Sets the output type to file export
     * 
     * @return {ScriptOutputRequest} 
     */
    outputFileExport(): ScriptOutputRequest;

    /**
     * Sets the output type to mail
     * 
     * @return {ScriptOutputRequest} 
     */
    outputMail(): ScriptOutputRequest;

    /**
     * Sets the output type to printing
     * 
     * @return {ScriptOutputRequest} 
     */
    outputPrint(): ScriptOutputRequest;

    /**
     * Sets the output type
     * 
     * @param {string} outputType - 
     * @return {ScriptOutputRequest} 
     */
    outputType(outputType: string | null): ScriptOutputRequest;

    /**
     * Sets the output type to user message
     * 
     * @return {ScriptOutputRequest} 
     */
    outputUserMessage(): ScriptOutputRequest;

    /**
     * Sets the user ID
     * 
     * @param {Long} userId - 
     * @return {ScriptOutputRequest} 
     */
    setUserId(userId: Long | null): ScriptOutputRequest;

    /**
     * Adds an user recipient to the output
     * 
     * @param {Long} userId - Sets the user id
     * @param {string} emailAddress - Sets the email address
     * @param {string} alias - Sets the alias
     * @return {ScriptOutputRequest} 
     */
    userRecipient(userId: Long, emailAddress: string | null, alias: string | null): ScriptOutputRequest;
}

/**
 * Data type for date values
 */
export interface ScriptingDate {

    /**
     * Creates a date-time value at the start of the day based on this date value
     * 
     * @return {ScriptingDateTime} 
     */
    atStartOfDay(): ScriptingDateTime;

    /**
     * Creates a date-time value based on this date value
     * 
     * @param {number} hour - 
     * @param {number} minute - 
     * @param {number} second - 
     * @return {ScriptingDateTime} 
     */
    atTime(hour: number, minute: number, second: number): ScriptingDateTime;

    /**
     * Returns the day of the month (1-31) of the date value
     * 
     * @return {number} 
     */
    getDayOfMonth(): number;

    /**
     * Returns the day of the week (1-7 = Mon-Sun) of the date value
     * 
     * @return {number} 
     */
    getDayOfWeek(): number;

    /**
     * Returns the day of the year (1-365/366) of the date value
     * 
     * @return {number} 
     */
    getDayOfYear(): number;

    /**
     * Returns the month (1-12) of the date value
     * 
     * @return {number} 
     */
    getMonthValue(): number;

    /**
     * Returns the year of the date value
     * 
     * @return {number} 
     */
    getYear(): number;

    /**
     * Is this date value after the other date value?
     * 
     * @param {ScriptingDate} other - The other date value
     * @return {boolean} 
     */
    isAfter(other: ScriptingDate): boolean;

    /**
     * Is this date value before the other date value?
     * 
     * @param {ScriptingDate} other - The other date value
     * @return {boolean} 
     */
    isBefore(other: ScriptingDate): boolean;

    /**
     * Is this date value equal to the other date value?
     * 
     * @param {ScriptingDate} other - The other date value
     * @return {boolean} 
     */
    isEqual(other: ScriptingDate): boolean;

    /**
     * Is the date in a leap year?
     * 
     * @return {boolean} 
     */
    isLeapYear(): boolean;

    /**
     * Number of days in the month of the date value
     * 
     * @return {number} 
     */
    lengthOfMonth(): number;

    /**
     * Number of days in the year of the date value
     * 
     * @return {number} 
     */
    lengthOfYear(): number;

    /**
     * New date value based on this date value with the given days subtracted
     * 
     * @param {Long} days - 
     * @return {ScriptingDate} 
     */
    minusDays(days: Long): ScriptingDate;

    /**
     * New date value based on this date value with the given months subtracted
     * 
     * @param {Long} months - 
     * @return {ScriptingDate} 
     */
    minusMonths(months: Long): ScriptingDate;

    /**
     * New date value based on this date value with the given weeks subtracted
     * 
     * @param {Long} weeks - 
     * @return {ScriptingDate} 
     */
    minusWeeks(weeks: Long): ScriptingDate;

    /**
     * New date value based on this date value with the given years subtracted
     * 
     * @param {Long} years - 
     * @return {ScriptingDate} 
     */
    minusYears(years: Long): ScriptingDate;

    /**
     * New date value based on this date value with the given days added
     * 
     * @param {Long} days - 
     * @return {ScriptingDate} 
     */
    plusDays(days: Long): ScriptingDate;

    /**
     * New date value based on this date value with the given months added
     * 
     * @param {Long} months - 
     * @return {ScriptingDate} 
     */
    plusMonths(months: Long): ScriptingDate;

    /**
     * New date value based on this date value with the given weeks added
     * 
     * @param {Long} weeks - 
     * @return {ScriptingDate} 
     */
    plusWeeks(weeks: Long): ScriptingDate;

    /**
     * New date value based on this date value with the given years added
     * 
     * @param {Long} years - 
     * @return {ScriptingDate} 
     */
    plusYears(years: Long): ScriptingDate;

    /**
     * New date value based on this date value with the day of the month (1-31) replaced
     * 
     * @param {number} dayOfMonth - 
     * @return {ScriptingDate} 
     */
    withDayOfMonth(dayOfMonth: number): ScriptingDate;

    /**
     * New date value based on this date value with the day of the year (1-365/366) replaced
     * 
     * @param {number} dayOfYear - 
     * @return {ScriptingDate} 
     */
    withDayOfYear(dayOfYear: number): ScriptingDate;

    /**
     * New date value based on this date value with the month (1-12) replaced
     * 
     * @param {number} month - 
     * @return {ScriptingDate} 
     */
    withMonth(month: number): ScriptingDate;

    /**
     * New date value based on this date value with the year replaced
     * 
     * @param {number} year - 
     * @return {ScriptingDate} 
     */
    withYear(year: number): ScriptingDate;
}

/**
 * Data type for date-time values
 */
export interface ScriptingDateTime {

    /**
     * Returns the day of the month (1-31) of the date-time value
     * 
     * @return {number} 
     */
    getDayOfMonth(): number;

    /**
     * Returns the day of the week (1-7 = Mon-Sun) of the date-time value
     * 
     * @return {number} 
     */
    getDayOfWeek(): number;

    /**
     * Returns the day of the year (1-365/366) of the date-time value
     * 
     * @return {number} 
     */
    getDayOfYear(): number;

    /**
     * Returns the hour (0-23) of this date-time value
     * 
     * @return {number} 
     */
    getHour(): number;

    /**
     * Returns the minute (0-59) of this date-time value
     * 
     * @return {number} 
     */
    getMinute(): number;

    /**
     * Returns the month (1-12) of the date-time value
     * 
     * @return {number} 
     */
    getMonthValue(): number;

    /**
     * Returns the second (0-59) of this date-time value
     * 
     * @return {number} 
     */
    getSecond(): number;

    /**
     * Returns the year of the date-time value
     * 
     * @return {number} 
     */
    getYear(): number;

    /**
     * Is this date-time value after the other date-time value?
     * 
     * @param {ScriptingDateTime} other - The other date-time value
     * @return {boolean} 
     */
    isAfter(other: ScriptingDateTime): boolean;

    /**
     * Is this date-time value before the other date-time value?
     * 
     * @param {ScriptingDateTime} other - The other date-time value
     * @return {boolean} 
     */
    isBefore(other: ScriptingDateTime): boolean;

    /**
     * Is this date-time value equal to the other date-time value?
     * 
     * @param {ScriptingDateTime} other - The other date-time value
     * @return {boolean} 
     */
    isEqual(other: ScriptingDateTime): boolean;

    /**
     * New date-time value based on this value with the given hours subtracted
     * 
     * @param {Long} hours - 
     * @return {ScriptingDateTime} 
     */
    minusHours(hours: Long): ScriptingDateTime;

    /**
     * New date-time value based on this value with the given minutes subtracted
     * 
     * @param {Long} minutes - 
     * @return {ScriptingDateTime} 
     */
    minusMinutes(minutes: Long): ScriptingDateTime;

    /**
     * New date-time value based on this value with the given seconds subtracted
     * 
     * @param {Long} seconds - 
     * @return {ScriptingDateTime} 
     */
    minusSeconds(seconds: Long): ScriptingDateTime;

    /**
     * New date-time value based on this value with the given hours added
     * 
     * @param {Long} hours - 
     * @return {ScriptingDateTime} 
     */
    plusHours(hours: Long): ScriptingDateTime;

    /**
     * New date-time value based on this value with the given minutes added
     * 
     * @param {Long} minutes - 
     * @return {ScriptingDateTime} 
     */
    plusMinutes(minutes: Long): ScriptingDateTime;

    /**
     * New date-time value based on this value with the given seconds added
     * 
     * @param {Long} seconds - 
     * @return {ScriptingDateTime} 
     */
    plusSeconds(seconds: Long): ScriptingDateTime;

    /**
     * Returns only the date value of this date-time value
     * 
     * @return {ScriptingDate} 
     */
    toDate(): ScriptingDate;

    /**
     * New date-time value based on this value with the hour (0-23) replaced
     * 
     * @param {number} hour - 
     * @return {ScriptingDateTime} 
     */
    withHour(hour: number): ScriptingDateTime;

    /**
     * New date-time value based on this value with the minute (0-59) replaced
     * 
     * @param {number} minute - 
     * @return {ScriptingDateTime} 
     */
    withMinute(minute: number): ScriptingDateTime;

    /**
     * New date-time value based on this value with the second (0-59) replaced
     * 
     * @param {number} second - 
     * @return {ScriptingDateTime} 
     */
    withSecond(second: number): ScriptingDateTime;
}

export interface ScriptingOutputStream {
}

/**
 * Reference info.
 */
export interface ScriptingReferenceable {

    /**
     * Reference id.
     */
    readonly "id": Long | null;

    /**
     * Reference label.
     */
    readonly "label": string | null;

    /**
     * Reference key.
     */
    readonly "refKey": string | null;
}

/**
 * For easily writing data in XML format
 */
export interface ScriptingXmlWriter {

    /**
     * Closes the writer and the associated data source
     * 
     */
    close(): void | null;

    /**
     * Ends the XML document (closes any elements that are still open)
     * 
     */
    closeAllOpenElements(): void | null;

    /**
     * Closes the current element
     * 
     */
    closeElement(): void | null;

    /**
     * Opens an element
     * 
     * @param {string} name - Element name
     */
    openElement(name: string): void | null;

    /**
     * Writes an attribute to the current element
     * 
     * @param {string} name - Attribute name
     * @param {string} value - Attribute value
     */
    writeAttribute(name: string, value: string): void | null;

    /**
     * Writes a CDATA block
     * 
     * @param {string} data - CDATA content
     */
    writeCData(data: string): void | null;

    /**
     * Writes a character string (e.g. within an XML tag)
     * 
     * @param {string} data - Character string
     */
    writeCharacters(data: string): void | null;

    /**
     * Writes an XML comment
     * 
     * @param {string} comment - Comment text
     */
    writeComment(comment: string): void | null;

    /**
     * Writes an empty (self-closing) element
     * 
     * @param {string} name - Element name
     */
    writeEmptyElement(name: string): void | null;

    /**
     * Writes the XML prolog (<?xml ...?>)
     * 
     * @param {string} encoding - Encoding, e.g. UTF-8
     * @param {string} version - XML version, e.g. 1.0
     */
    writeProlog(encoding: string, version: string): void | null;
}

/**
 * HTTP client for scripting
 */
export interface SecureHttpClient {

    /**
     * Creates a GET request
     * 
     * @return {SecureHttpRequest} GET request
     */
    createGetRequest(): SecureHttpRequest;

    /**
     * Creates a POST request
     * 
     * @return {SecureHttpRequest} POST request
     */
    createPostRequest(): SecureHttpRequest;

    /**
     * Creates a PUT request
     * 
     * @return {SecureHttpRequest} PUT request
     */
    createPutRequest(): SecureHttpRequest;
}

/**
 * HTTP request created by the SecureHttpClient
 */
export interface SecureHttpRequest {

    /**
     * Sets the body for the request
     * 
     * @param {string} body - Request body
     * @return {SecureHttpRequest} This instance
     */
    body(body: string): SecureHttpRequest;

    /**
     * Sets the content type for the request
     * 
     * @param {string} contentType - Content-Type
     * @return {SecureHttpRequest} This instance
     */
    contentType(contentType: string): SecureHttpRequest;

    /**
     * Executes the request
     * 
     * @return {SecureHttpResponse} Response to the request
     */
    execute(): SecureHttpResponse;

    /**
     * Sets a header for the request, replacing existing values of the same header. At least one value is required; for a header with an empty value, pass an empty string.
     * 
     * @param {string} name - Name of the header
     * @param {Array<string>} value - Values of the header, at least one
     * @return {SecureHttpRequest} This instance
     */
    header(name: string, ...value: [string, ...string[]]): SecureHttpRequest;

    /**
     * Sets the timeout in seconds for the request
     * 
     * @param {number} timeoutInSeconds - Timeout in seconds
     * @return {SecureHttpRequest} This instance
     */
    timeoutInSeconds(timeoutInSeconds: number): SecureHttpRequest;

    /**
     * Sets the URI for the request
     * 
     * @param {string} uri - URI
     * @return {SecureHttpRequest} This instance
     */
    uri(uri: string): SecureHttpRequest;

    /**
     * Adds a URI parameter to the request
     * 
     * @param {string} name - Name of the parameter
     * @param {object} value - Value of the parameter
     * @return {SecureHttpRequest} This instance
     */
    uriParameter(name: string, value: object | null): SecureHttpRequest;
}

/**
 * Response to a request of the SecureHttpClient
 */
export interface SecureHttpResponse {

    /**
     * Returns the body of the response
     * 
     * @return {string} Response body
     */
    getBody(): string | null;

    /**
     * Returns the body of the response as a byte array
     * 
     * @return {Array<number>} Response body as a byte array
     */
    getBodyAsBytes(): Array<number> | null;

    /**
     * Returns the content type of the response body
     * 
     * @return {string} Content type of the response body
     */
    getContentType(): string | null;

    /**
     * Returns the value of a header
     * 
     * @param {string} name - Name of a header
     * @return {string} Value of the header, or null if it is not present
     */
    getHeaderValue(name: string): string | null;

    /**
     * Returns the values of a header as a list
     * 
     * @param {string} name - Name of a header
     * @return {Array<string>} Values of the header as a list
     */
    getHeaderValueAsList(name: string): Array<string>;

    /**
     * Returns the headers of the response as a name-value list
     * 
     * @return {Array<string>} Response headers as a name-value list
     */
    getHeaders(): Array<string>;

    /**
     * HTTP status code of the response
     * 
     * @return {number} HTTP status code
     */
    getHttpStatus(): number;

    /**
     * Checks whether a header is present
     * 
     * @param {string} name - Name of a header
     * @return {boolean} Whether the header is present
     */
    hasHeader(name: string): boolean;
}

export const enum SequenceAssignmentMode {
    MANUAL = 'MANUAL',
    AUTOMATIC = 'AUTOMATIC',
    SEMI_AUTOMATIC = 'SEMI_AUTOMATIC',
    FREE = 'FREE'
}

export const enum SequenceType {
    NON_POOLED_SEQUENCES = 'NON_POOLED_SEQUENCES',
    POOLED_SEQUENCES = 'POOLED_SEQUENCES',
    PREFETCHED_SEQUENCES = 'PREFETCHED_SEQUENCES'
}

export interface SequencerConfiguration {

    /**
     * Is the sequencer active?
     */
    "active": boolean | null;

    /**
     * Alternative configuration used to generate sequences instead of this configuration
     */
    get "alternativeConfiguration"(): ApiObjectReference | null;
    set "alternativeConfiguration"(value: (ApiObjectReference | Long) | null);

    /**
     * Contains details about the sequencer configuration
     */
    "configurationDetail": SequencerConfigurationDetail;

    /**
     * Group of the sequencer configuration (e.g. Document, Account, ...)
     */
    readonly "configurationGroup": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Unique key to identify the sequencer configuration
     */
    readonly "key": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface SequencerConfigurationDetail {

    /**
     * Assignment procedure.
     */
    "assignmentMode": SequenceAssignmentMode;

    /**
     * Prefix expression.
     */
    "expression": string | null;

    /**
     * Initial value.
     */
    "initialValue": Long;

    /**
     * Length.
     */
    "length": number;

    /**
     * Uniqueness check.
     */
    "numberUnique": boolean;

    /**
     * Padding character.
     */
    "padChar": string;

    /**
     * Postfix expression.
     */
    "postExpression": string | null;

    /**
     * Sequence type.
     */
    "type": SequenceType;
}

export interface SerialNumberWithQuantityApi {

    /**
     * Quantity.
     */
    "quantity": number | null;

    /**
     * Serial number.
     */
    "serialNumber": ArticleSerialNumber | null;
}

export interface ShelfCommonMapper {
}

export interface ShelfDocument {

    /**
     * Alias
     */
    "alias": string | null;

    /**
     * Custom data.
     */
    "custom": EavShelfdocument | null;

    /**
     * Deletion status.
     */
    readonly "deletionState": ShelfDocumentDeletionState | null;

    /**
     * description of this document
     */
    "description": string | null;

    /**
     * Date of this Entry/Document
     */
    "entryDate": ScriptingDate;

    /**
     * External identifier.
     */
    readonly "externalId": UUID | null;

    /**
     * file data
     */
    readonly "file": ShelfFile | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * Automatic deletion from.
     */
    readonly "plannedRemovalDate": ScriptingDate | null;

    /**
     * Share information.
     */
    readonly "shares": Array<ShelfShare> | null;

    /**
     * Status.
     */
    readonly "state": ShelfDocumentState | null;

    /**
     * List of tags
     */
    "tags": Array<TagDto> | null;

    /**
     * Multilingual labels.
     */
    "translatableTexts": Array<ShelfTranslatableText> | null;

    /**
     * Document type.
     */
    "type": ShelfDocumentType | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ShelfDocumentAttribution {

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Main DMS resource link.
     */
    readonly "mainAttribution": boolean | null;

    /**
     * Should the document be published?
     */
    "publish": boolean | null;

    /**
     * Relation type or purpose.
     */
    "purpose": string;

    /**
     * id of the referenced object
     */
    "refId": Long;

    /**
     * type of the referenced object
     */
    "refType": string | null;

    /**
     * Linked DMS resource identifier.
     */
    "shelfResourceId": Long | null;

    /**
     * Available image transformations.
     */
    readonly "transformationKeys": Array<string> | null;

    /**
     * Field managed by the UI.
     */
    "uiComment": string | null;

    /**
     * Field managed by the UI.
     */
    "uiFavorite": boolean;

    /**
     * Field managed by the UI.
     */
    "uiSort": number | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum ShelfDocumentDeletionState {
    NOT_YET = 'NOT_YET',
    PREPARE_DELETE = 'PREPARE_DELETE',
    FILE_DELETED = 'FILE_DELETED',
    MANUALLY_RETAIN = 'MANUALLY_RETAIN'
}

export const enum ShelfDocumentState {
    DRAFT = 'DRAFT',
    FILE_ATTACHED = 'FILE_ATTACHED',
    MISSING = 'MISSING'
}

export interface ShelfDocumentType {

    /**
     * access level for deleting
     */
    "accessLevelDelete": number | null;

    /**
     * Access level for reading.
     */
    "accessLevelRead": number | null;

    /**
     * access level for writing
     */
    "accessLevelWrite": number | null;

    /**
     * Is the document type active?
     */
    "active": boolean | null;

    /**
     * Can documents of this type be marked for deletion manually before the removal date?
     */
    "allowManualDeletionBeforeRemovalDate": boolean;

    /**
     * duration of storage in years, corresponds to the year offset of removalDateCalculation
     */
    "duration": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * unique key of type
     */
    readonly "key": string | null;

    /**
     * label of type
     */
    "label": string;

    /**
     * relative date expression to calculate the removal date based on the entry date, e.g. rd{1.1.+9} for 9 years from January 1st of the entry year. null if no automatic removals should be done.
     */
    "removalDateCalculation": string | null;

    /**
     * storage rule for revisions
     */
    "revisionStorageRule": number | null;

    /**
     * system presetting
     */
    readonly "systemPresetting": boolean;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ShelfFile {

    /**
     * detected content type
     */
    readonly "contentType": string | null;

    /**
     * fileSize
     */
    readonly "fileSize": Long | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * meta data
     */
    readonly "metaDataEntries": Array<ShelfFileMetaData> | null;

    /**
     * file-extension of this entry
     */
    readonly "publicFileExtension": string | null;

    /**
     * file-name (without extension) of this entry
     */
    readonly "publicFileName": string | null;

    /**
     * revision number of this file
     */
    readonly "revisionNumber": number;

    /**
     * current reference of this file in our storage 
     */
    readonly "storageHandle": string | null;

    /**
     * subFiles for this file
     */
    readonly "subFiles": Array<SubFileInfo> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ShelfFileMetaData {

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Metadata key.
     */
    "metaKey": string;

    /**
     * Metadata value.
     */
    "metaValue": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface ShelfFileUploadSession {
}

export interface ShelfShare {

    /**
     * App identifier.
     */
    "appId": UUID | null;

    /**
     * Availability.
     */
    "availability": ShelfShareAvailability;

    /**
     * Custom fields.
     */
    "custom": EavShelfshare | null;

    /**
     * Revision hash.
     */
    readonly "eTag": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * When the public resource was created.
     */
    readonly "publicUrlCreatedAt": ScriptingDate | null;

    /**
     * For how many minutes this resource path stays accessible (null means unlimited).
     */
    "publicUrlDurationInMinutes": Long | null;

    /**
     * URL path segment that gives public access to this resource.
     */
    readonly "publicUrlPath": string | null;

    /**
     * Publication status.
     */
    "publishState": ShelfSharePublishState | null;

    /**
     * Revision
     */
    readonly "revision": number;

    /**
     * External reference to this share.
     */
    "sharedByExternalRef": string | null;

    /**
     * Number of uses.
     */
    readonly "timesUsed": number;

    /**
     * Multilingual labels.
     */
    "translatableTexts": Array<ShelfTranslatableText> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum ShelfShareAvailability {
    UNLIMITED = 'UNLIMITED',
    ONE_TIME_USE = 'ONE_TIME_USE'
}

export const enum ShelfSharePublishState {
    SYNCED = 'SYNCED',
    PENDING = 'PENDING',
    DRAFT = 'DRAFT'
}

export interface ShelfTranslatableText {

    /**
     * Alternative text.
     */
    "alternativeText": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Language.
     */
    "languageCode": string;

    /**
     * Meta title.
     */
    "metaTitle": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface Stock {

    /**
     * Stock.
     */
    "amount": number;

    /**
     * Article.
     */
    "articleId": Long;

    /**
     * Serial number.
     */
    "serialNumber": ArticleSerialNumber | null;

    /**
     * Storage bin display name.
     */
    readonly "storageBinDisplayName": string | null;

    /**
     * Storage bin.
     */
    "storageBinId": Long;
}

export const enum StockJournalFactor {
    NONE = 'NONE',
    INCREMENT = 'INCREMENT',
    DECREMENT = 'DECREMENT'
}

export interface StockMovementManualApi {

    /**
     * Article.
     */
    "articleId": Long;

    /**
     * Expiry date.
     */
    "expiryDate": ScriptingDate | null;

    /**
     * Receipt or issue.
     */
    "factor": StockJournalFactor;

    /**
     * Ignore expiry date on stock booking
     */
    "ignoreExpiryDateOnStockBooking": boolean;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * Price unit the purchase price refers to.
     */
    "priceUnit": number | null;

    /**
     * Purchase price per price unit (see priceUnit); only relevant for receipts.
     */
    "purchasePrice": number | null;

    /**
     * Quantity.
     */
    "quantity": number;

    /**
     * Serial number 1 to book.
     */
    "serialNumber1": string | null;

    /**
     * Serial number 2 to book.
     */
    "serialNumber2": string | null;

    /**
     * Note on the serial number.
     */
    "serialNumberNote": string | null;

    /**
     * Storage bin.
     */
    "storageBinId": Long | null;

    /**
     * Storage.
     */
    "storageId": Long;

    /**
     * Storage location (only relevant for receipts).
     */
    "storageLocation": string | null;
}

export interface StockTransferApi {

    /**
     * Article.
     */
    "articleId": Long;

    /**
     * Booking date.
     */
    "bookDate": ScriptingDate | null;

    /**
     * Ignore expiry date on stock booking
     */
    "ignoreExpiryDateOnStockBooking": boolean;

    /**
     * Note.
     */
    "note": string | null;

    /**
     * Picklist line component, if the booking takes place for it.
     */
    "picklistLineComponentId": Long | null;

    /**
     * Quantity.
     */
    "quantity": number;

    /**
     * Serial number.
     */
    "serialNumberId": Long | null;

    /**
     * Source storage bin.
     */
    "sourceStorageBinId": Long | null;

    /**
     * Source storage.
     */
    "sourceStorageId": Long;

    /**
     * Target storage bin.
     */
    "targetStorageBinId": Long | null;

    /**
     * Target storage.
     */
    "targetStorageId": Long;
}

export interface StockTransferResult {

    /**
     * Transferred article.
     */
    get "article"(): ApiObjectReference | null;
    set "article"(value: (ApiObjectReference | Long) | null);

    /**
     * Transferred serial number.
     */
    get "serialNumber"(): ApiObjectReference | null;
    set "serialNumber"(value: (ApiObjectReference | Long) | null);

    /**
     * New stock of the source storage bin.
     */
    "sourceNewStock": number | null;

    /**
     * Previous stock of the source storage bin.
     */
    "sourceOldStock": number | null;

    /**
     * Source storage.
     */
    get "sourceStorage"(): ApiObjectReference | null;
    set "sourceStorage"(value: (ApiObjectReference | Long) | null);

    /**
     * Source storage bin.
     */
    get "sourceStorageBin"(): ApiObjectReference | null;
    set "sourceStorageBin"(value: (ApiObjectReference | Long) | null);

    /**
     * New stock of the target storage bin.
     */
    "targetNewStock": number | null;

    /**
     * Previous stock of the target storage bin.
     */
    "targetOldStock": number | null;

    /**
     * Target storage.
     */
    get "targetStorage"(): ApiObjectReference | null;
    set "targetStorage"(value: (ApiObjectReference | Long) | null);

    /**
     * Target storage bin.
     */
    get "targetStorageBin"(): ApiObjectReference | null;
    set "targetStorageBin"(value: (ApiObjectReference | Long) | null);
}

export interface StorageBinRef {

    /**
     * Display color.
     */
    "color": string | null;

    /**
     * Display name.
     */
    "displayName": string | null;

    /**
     * Unique identifier.
     */
    "id": Long | null;

    /**
     * Route position.
     */
    "routePosition": number | null;

    /**
     * Reference to the storage.
     */
    get "storageRef"(): ApiObjectReference | null;
    set "storageRef"(value: (ApiObjectReference | Long) | null);
}

/**
 * Stores the written data as a string
 */
export interface StringCollectorOutputStream {

    /**
     * Returns the content collected so far
     * 
     * @return {string} 
     */
    getContent(): string;
}

export interface SubFileInfo {

    /**
     * Content type.
     */
    "contentType": string | null;

    /**
     * Full-Path
     */
    "fullPath": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * file last modified
     */
    "modifiedAt": ScriptingDateTime | null;

    /**
     * fileName
     */
    "name": string | null;

    /**
     * Parent-Path
     */
    "parentPath": string | null;

    /**
     * Associated FileEntity.
     */
    get "shelfFile"(): ApiObjectReference | null;
    set "shelfFile"(value: (ApiObjectReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface Supplier {

    /**
     * finance account-number of supplier
     */
    "accountingNumber": string | null;

    /**
     * active true/false
     */
    readonly "active": boolean | null;

    /**
     * Billing type, net or gross.
     */
    "billingType": AccountBillingType | null;

    /**
     * Creation of an outgoing delivery document for a drop shipping supplier order.
     */
    "createCustomerDeliveryWhenDropShipping": boolean;

    /**
     * currency code  IsoAlpha3
     */
    "currencyCode": string | null;

    /**
     * Delivery time in (working) days.
     */
    "defaultDeliveryTime": number | null;

    /**
     * reference to the delivery method
     */
    get "deliveryMethodRef"(): ApiObjectReference | null;
    set "deliveryMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * reference to the delivery term
     */
    get "deliveryTermRef"(): ApiObjectReference | null;
    set "deliveryTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Indicates whether drop shipping is allowed.
     */
    "dropShippingAllowed": boolean;

    /**
     * Should this be dunned?
     */
    "dunning": boolean;

    /**
     * Free of freight costs from.
     */
    "freeShippingValue": number | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Minimum order value.
     */
    "minimumOrderValue": number | null;

    /**
     * number of supplier
     */
    "number": string | null;

    /**
     * Order block.
     */
    "orderBlocked": boolean;

    /**
     * suppliers number for us
     */
    "ourNumber": string | null;

    /**
     * reference to the payment method
     */
    get "paymentMethodRef"(): ApiObjectReference | null;
    set "paymentMethodRef"(value: (ApiObjectReference | Long) | null);

    /**
     * reference to the payment term
     */
    get "paymentTermRef"(): ApiObjectReference | null;
    set "paymentTermRef"(value: (ApiObjectReference | Long) | null);

    /**
     * country code performance country IsoAlpha3
     */
    "performanceCountryCode": string | null;

    /**
     * Eligible for inclusion in order proposals.
     */
    "permissibleForOrderProposal": boolean;

    /**
     * reference to responsible user
     */
    get "responsibleUserRef"(): ApiObjectReference | null;
    set "responsibleUserRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Supplier group.
     */
    get "supplierGroupRef"(): ApiObjectReference | null;
    set "supplierGroupRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Taxable or tax free.
     */
    "taxable": boolean;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface TagDto {

    /**
     * Color for displaying the tag.
     */
    "color": string | null;

    /**
     * Color in the management UI.
     */
    "editColor": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Tag label.
     */
    "label": string;

    /**
     * Color in the search UI.
     */
    "searchColor": string | null;

    /**
     * Tag group.
     */
    get "tagGroup"(): ApiCreatableReference | null;
    set "tagGroup"(value: (ApiCreatableReference | Long) | null);

    /**
     * Tag type.
     */
    "type": TagType;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum TagType {
    COMMON = 'COMMON',
    ACCOUNT = 'ACCOUNT',
    PRODUCT = 'PRODUCT',
    ASSET = 'ASSET',
    DOCUMENT = 'DOCUMENT',
    OPEN_ITEM = 'OPEN_ITEM',
    CRM_COMMON = 'CRM_COMMON',
    CRM_TASK = 'CRM_TASK',
    CRM_DEAL = 'CRM_DEAL',
    CRM_PROJECT = 'CRM_PROJECT',
    DMS_SHELF_DOCUMENT = 'DMS_SHELF_DOCUMENT'
}

/**
 * Filter details for task output.
 */
export interface TaskOutputFilterData {

    /**
     * Sent event.
     */
    readonly "event": string | null;

    /**
     * Reference links.
     */
    readonly "links": Array<ScriptingReferenceable>;

    /**
     * Master id.
     */
    readonly "masterId": string | null;

    /**
     * Reference.
     */
    readonly "referenceable": ScriptingReferenceable | null;
}

export interface TaxIdForeignCountry {

    /**
     * ISO 2 Code of the country this tax ID is used for
     */
    "countryCode": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Tax ID of the company in the associated country
     */
    "taxId": string | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum TaxIdVerificationState {
    NOT_YET_VERIFIED = 'NOT_YET_VERIFIED',
    VALID = 'VALID',
    VALID_WITH_INVALID_ADDRESS = 'VALID_WITH_INVALID_ADDRESS',
    INVALID = 'INVALID',
    NOT_NEEDED = 'NOT_NEEDED'
}

export const enum TaxPerformanceLocationType {
    DOMESTIC = 'DOMESTIC',
    EUROPEAN_COMMUNITY = 'EUROPEAN_COMMUNITY',
    INTERNATIONAL = 'INTERNATIONAL'
}

export interface TaxRate {

    /**
     * is this tax-rate active (selectable)
     */
    readonly "active": boolean | null;

    /**
     * the country code for this tax-rate
     */
    "countryCode": string;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * the rate of this tax-rate
     */
    "rate": number;

    /**
     * a type lable, this tax-rate is associated with. this label is used as a selector in the TaxSchema resource
     */
    get "typeRef"(): ApiCreatableReference;
    set "typeRef"(value: (ApiCreatableReference | Long));

    /**
     * the date, this entry is valid from
     */
    "validFrom": ScriptingDate;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum TaxSituationOrigin {
    UNDEFINED = 'UNDEFINED',
    USER_DEFINED = 'USER_DEFINED',
    FROM_CUSTOMER = 'FROM_CUSTOMER',
    FROM_SUPPLIER = 'FROM_SUPPLIER',
    FROM_SALES_AGENT = 'FROM_SALES_AGENT',
    FROM_DELIVERY_ADDRESS = 'FROM_DELIVERY_ADDRESS',
    FROM_DEFAULT_ADDRESS = 'FROM_DEFAULT_ADDRESS',
    FROM_OWN_ADDRESS = 'FROM_OWN_ADDRESS',
    FROM_TAX_ID = 'FROM_TAX_ID'
}

export const enum TaxStateType {
    TAX_FREE = 'TAX_FREE',
    TAX_ABLE = 'TAX_ABLE'
}

export const enum TaxableOrigin {
    FROM_ACCOUNT = 'FROM_ACCOUNT',
    USER_DEFINED = 'USER_DEFINED'
}

export interface TextEnumCreate {

    /**
     * active
     */
    readonly "active": boolean | null;

    /**
     * Custom data.
     */
    "custom": EavTextenumeration | null;

    /**
     * Text enumeration group.
     */
    "groupKey": string;

    /**
     * Enumeration value.
     */
    "label": string | null;

    /**
     * Visible.
     */
    "visible": boolean | null;
}

export interface TextEnumGet {

    /**
     * active
     */
    readonly "active": boolean | null;

    /**
     * Custom data.
     */
    "custom": EavTextenumeration | null;

    /**
     * Text enumeration group.
     */
    readonly "groupKey": string | null;

    /**
     * Unique identifier.
     */
    readonly "id": Long | null;

    /**
     * Enumeration value.
     */
    "label": string | null;

    /**
     * System presetting.
     */
    readonly "systemPresetting": boolean | null;

    /**
     * Visible.
     */
    "visible": boolean | null;
}

export const enum TextPosition {
    HEADER_TEXT = 'HEADER_TEXT',
    FOOTER_TEXT = 'FOOTER_TEXT'
}

export interface TextTemplate {

    /**
     * Account these templates apply to.
     */
    "accountId": Long | null;

    /**
     * Is this text template active?
     */
    readonly "active": boolean | null;

    /**
     * Article these templates apply to.
     */
    "articleId": Long | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Text template label.
     */
    "label": string | null;

    /**
     * Texts in the offered languages.
     */
    "languageSpecificContents": Array<LocalizedTextTemplateContent> | null;

    /**
     * The generated DocumentText appears in the document it is inserted or resolved in, but is not transferred into any further successor document.
     */
    "notTransferableIntoFurtherDocuments": boolean;

    /**
     * Generated DocumentText position.
     */
    "position": TextPosition | null;

    /**
     * Should the text template content only be resolved when the document is transferred?
     */
    "resolveContentInFollowUpDocument": boolean | null;

    /**
     * Sales channel.
     */
    get "salesChannelRef"(): ApiObjectReference | null;
    set "salesChannelRef"(value: (ApiObjectReference | Long) | null);

    /**
     * Is a separate DocumentLine created for the text template?
     */
    "separateLine": boolean | null;

    /**
     * Predecessor document types; together with the target document types they define the transitions this template applies to.
     */
    "sourceDocumentTypes": Array<ApiObjectReference> | null;

    /**
     * Target document types; together with the predecessor document types they define the transitions this template applies to.
     */
    "targetDocumentTypes": Array<ApiObjectReference> | null;

    /**
     * Template purpose.
     */
    "templateType": TextTemplate$TextTemplateType | null;

    /**
     * Transfer the generated DocumentTexts when moving to successor documents?
     */
    "transferableIntoSubsequentDocuments": boolean | null;

    /**
     * When a UI hint is shown.
     */
    "uiHintTypes": Array<TextTemplate$UiHintType> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum TextTemplate$TextTemplateType {
    UI_HINT = 'UI_HINT',
    AUTOMATIC = 'AUTOMATIC',
    MANUAL = 'MANUAL'
}

export const enum TextTemplate$UiHintType {
    UI_HINT_MASTER_DATA = 'UI_HINT_MASTER_DATA',
    UI_HINT_DOCUMENT = 'UI_HINT_DOCUMENT'
}

export interface TssSignature {

    /**
     * External reference.
     */
    readonly "externalReference": string | null;

    /**
     * TSS response data.
     */
    readonly "responseData": string | null;

    /**
     * Revision
     */
    readonly "revision": number | null;

    /**
     * Signing status.
     */
    readonly "status": TssSignature$TssSignatureStatus | null;
}

export const enum TssSignature$TssSignatureStatus {
    FINISHED = 'FINISHED',
    ACTIVE = 'ACTIVE',
    CANCELLED = 'CANCELLED',
    ERROR = 'ERROR'
}

export const enum TunnelRestrictionCode {
    A = 'A',
    B = 'B',
    C = 'C',
    D = 'D',
    E = 'E'
}

export interface UUID {
}

export interface UnitTypeReference {

    /**
     * unique abbreviation
     */
    "abbreviation": string;

    /**
     * unit type id
     */
    "id": Long | null;

    /**
     * descriptive name
     */
    "name": string | null;
}

/**
 * Details for updating a document
 */
export interface UpdateDocumentRequest {

    /**
     * The document
     */
    "document": Document | null;

    /**
     * Additional parameters
     */
    "parameters": Array<AdditionalParameter> | null;
}

export interface User {

    /**
     * Is the user active?
     */
    readonly "active": boolean | null;

    /**
     * App-Identifier
     */
    readonly "appIdentifier": UUID | null;

    /**
     * email-address
     */
    "emailAddress": string | null;

    /**
     * is the email verified
     */
    readonly "emailVerified": boolean;

    /**
     * first-name
     */
    "firstName": string | null;

    /**
     * Groups.
     */
    "groups": Array<ApiObjectReference> | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * last-name
     */
    "lastName": string | null;

    /**
     * Is owner user?
     */
    readonly "owner": boolean;

    /**
     * Referenced customer user identifier (CustomerUserEntity.id from vab-manager).
     */
    readonly "referencedCustomerUserId": Long | null;

    /**
     * Roles.
     */
    "roles": Array<ApiObjectReference> | null;

    /**
     * User type
     */
    "type": CommonUserType | null;

    /**
     * username
     */
    "username": string | null;

    /**
     * Valid to
     */
    "validTo": ScriptingDateTime | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export const enum ValueType {
    PERCENT = 'PERCENT',
    FIX = 'FIX'
}

export interface VariantAttribute {

    /**
     * Is this active?
     */
    readonly "active": boolean | null;

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * Unique identifier.
     */
    "identifier": string;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label (multilingual).
     */
    "labels": Array<VariantDescription> | null;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface VariantAttributeListing {

    /**
     * Custom fields.
     */
    "custom": EavVariantattributelisting | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Sales channel.
     */
    get "salesChannelRef"(): ApiObjectReference;
    set "salesChannelRef"(value: (ApiObjectReference | Long));

    /**
     * Variant attribute.
     */
    get "variantAttributeRef"(): ApiObjectReference;
    set "variantAttributeRef"(value: (ApiObjectReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface VariantDescription {

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label.
     */
    "label": string;

    /**
     * Language.
     */
    "languageCode": string;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface VariantSchema {

    /**
     * Is this active?
     */
    readonly "active": boolean | null;

    /**
     * Assigned attributes.
     */
    "attributeRefs": Array<ApiObjectReference> | null;

    /**
     * Description.
     */
    "description": string | null;

    /**
     * Eligible values.
     */
    "eligibleValueRefs": Array<ApiObjectReference> | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Label.
     */
    "label": string;

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface VariantValue {

    /**
     * Abbreviation.
     */
    "abbreviation": string;

    /**
     * Is this active?
     */
    readonly "active": boolean | null;

    /**
     * Variant attribute.
     */
    readonly "attributeRef": ApiObjectReference | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Multilingual labels.
     */
    "labels": Array<VariantDescription> | null;

    /**
     * Sort order.
     */
    "sortOrder": Long | null;

    /**
     * Reference to a unit type.
     */
    get "unitTypeRef"(): UnitTypeReference | null;
    set "unitTypeRef"(value: (UnitTypeReference | Long) | null);

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface VariantValueListing {

    /**
     * Custom fields.
     */
    "custom": EavVariantvaluelisting | null;

    /**
     * Unique identifier of the Object
     */
    "id": Long | null;

    /**
     * MetaInformations for this Object
     */
    readonly "info": MetaInfo | null;

    /**
     * Sales channel.
     */
    get "salesChannelRef"(): ApiObjectReference;
    set "salesChannelRef"(value: (ApiObjectReference | Long));

    /**
     * Variant attribute value.
     */
    get "variantValueRef"(): ApiObjectReference;
    set "variantValueRef"(value: (ApiObjectReference | Long));

    /**
     * Version Identifier for this Object (for PUT)
     */
    "version": Long | null;
}

export interface VariantValueReference {

    /**
     * Description.
     */
    readonly "description": string | null;

    /**
     * Identifier
     */
    "id": Long;

    /**
     * Label.
     */
    readonly "label": string | null;

    /**
     * Variant attribute.
     */
    readonly "variantAttributeRef": ApiObjectReference | null;
}

export interface WorkflowInstanceDetails {

    "id": Long | null;

    "state": EWorkflowInstanceState | null;
}

