import {
    Long
} from "./base_types"

import {
    Account, AccountAddress, AccountBankdetail, AccountListing, 
    AccountLoanValue, AccountManufacturer, AccountManufacturerDescription, 
    AccountPerson, AccountRelation, AdditionalParameter, ApiCreatableReference, 
    ApiObjectReference, Article, Article$Metric, ArticleAssetInformation, 
    ArticleAvailabilityDetermination, ArticleBundleConversionInfo, 
    ArticleCustomer, ArticleIdentifier, ArticleListing, 
    ArticleListing$CustomFieldWithDefaults, 
    ArticleListing$WithDefaults_List_ArticleIdentifier, 
    ArticleListing$WithDefaults_String, ArticlePrintLabelSettings, 
    ArticleSerialNumber, ArticleStorage, ArticleSupplier, 
    AssemblyComponentReturnLine, Asset, AssetType, BulkTransferRequestApi, 
    BulkTransferResult, BundleSchema, BundleUnitTypeRatio, 
    CommissionAssignment, Contact, CountryReference, CreateNewDocumentRequest, 
    CrmActivity, CrmActivityOffHours, CrmActivityType, CrmChecklistItem, 
    CrmDeal, CrmDealTopic, CrmObjectRef, CrmParticipant, CrmPriority, 
    CrmProject, CrmReference, CrmReminder, CrmState, CrmSubType, CrmTask, 
    CrmTaskForm, CrmTaskLine, CrmTaskParticipant, CrmTaskPriceModifier, 
    CrmTypedDocumentRef, CrmTypedDocumentRefList, CurrencyReference, Customer, 
    DangerousGoodInformation, DealNotificationEventConfig, DeliveryMethod, 
    DeliveryTerm, DisassemblyRequest, DmsOutputStream, Document, 
    DocumentAdditionalInfo, DocumentAdditionalInfo$IncomingGoodsTarget, 
    DocumentAdditionalInfo$IncomingGoodsTargetOfLine, 
    DocumentAdditionalInfo$PrintedTranslatedField, 
    DocumentAdditionalInfo$SellerIdentifiers, DocumentAddress, 
    DocumentContractDetail, DocumentFabricationDetail, DocumentFinanceBooking, 
    DocumentLine, DocumentLineBooking, DocumentLineCommission, 
    DocumentLineComponent, DocumentLineComponentFabricationDetail, 
    DocumentLineCostDistribution, DocumentLineFabricationBookedComponent, 
    DocumentLineFabricationComponent, DocumentLineFabricationDetail, 
    DocumentLineFabricationDetailSerialNumber, DocumentLinePatchRequest, 
    DocumentLinePosDetail, DocumentLineRef, DocumentLineReturnDetail, 
    DocumentPatchRequest, DocumentPosDetail, DocumentPosPayment, 
    DocumentPriceModifier, DocumentRef, DocumentShippingCost, DocumentTax, 
    DocumentText, DocumentTransferToStateRequest, 
    DocumentTransferToTypeRequest, DocumentType, DocumentTypeFollowUp, 
    DocumentTypeLabel, DocumentTypeState, DummySerialNumberStockTransferApi, 
    ECrmPriorityType, ECrmSpecialDocumentRefType, ECrmType, ELinebreakType, 
    EScriptingAuthenticationType, EShelfDocumentDeletionState, 
    ExternalDocumentShippingCost, ExternalDocumentWithTaxesLine, 
    ExternalDocumentWithTaxesRequest, FabricationComponentForProduction, 
    FabricationDefectiveRequest, FabricationProduceRequest, 
    FabricationRemainingComponent, FabricationRevertRequest, 
    FabricationSerialNumber, Group, JsonNode, LocalizedTextTemplateContent, 
    OpenItem, PaymentMethod, PaymentTerm, PaymentTermRef, PickTrolley, 
    PickTrolleyBox, Picklist, PicklistLine, PicklistLineBooking, 
    PicklistLineComponent, PicklistTemplate, PicklistTemplate$DateRange, 
    PicklistTemplate$OrderSelectionOptions, 
    PicklistTemplate$PicklistCreationOptions, 
    PicklistTemplate$PicklistProcessingOptions, 
    PicklistTemplate$PicklistScript, PlainScriptingWriter, 
    PriceSelectionCriteria, Product, ProductArticleRef, ProductDiscount, 
    ProductGroup, ProductMainGroup, ProductPrice, RecommendedRetailPrice, 
    RequestDocument, RequestDocumentLine, RequestDocumentLineBooking, 
    RequestDocumentLineCommission, RequestDocumentLineFabricationDetail, 
    RequestDocumentLineShippingCostDetail, RequestDocumentPriceModifier, 
    RequestDocumentText, RevenueCalculation, SalesAgent, Scenario, 
    ScenarioActualValue, ScenarioDimension, ScenarioDimensionValue, 
    ScriptOutputRequest, ScriptingDate, ScriptingDateTime, 
    ScriptingOutputStream, ScriptingReferenceable, ScriptingXmlWriter, 
    SecureHttpClient, SequencerConfiguration, SequencerConfigurationDetail, 
    SerialNumberWithQuantityApi, ShelfDocument, ShelfDocumentAttribution, 
    ShelfDocumentType, ShelfFile, ShelfFileMetaData, ShelfShare, 
    ShelfTranslatableText, Stock, StockMovementManualApi, StockTransferApi, 
    StockTransferResult, StorageBinRef, StringCollectorOutputStream, 
    SubFileInfo, Supplier, TagDto, TaskOutputFilterData, TaxIdForeignCountry, 
    TextEnumCreate, TextEnumGet, TextTemplate, TssSignature, UnitTypeReference, 
    UpdateDocumentRequest, User, VariantAttribute, VariantAttributeListing, 
    VariantDescription, VariantSchema, VariantValue, VariantValueListing, 
    VariantValueReference
} from "./types"

/**
 * Service for processing account listings in scripts
 */
export interface AccountListingScriptingService {

    /**
     * Persists a DTO
     * 
     * @param {AccountListing} toCreate - The DTO to persist
     * @return {AccountListing} The persisted DTO
     */
    create(toCreate: AccountListing): AccountListing;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {AccountListing} The new DTO instance
     */
    getNewDto(): AccountListing;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<AccountListing>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<AccountListing>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {AccountListing} The DTO read
     */
    readById(id: Long): AccountListing;

    /**
     * Persists a DTO
     * 
     * @param {AccountListing} toStore - The DTO to persist
     * @return {AccountListing} The persisted DTO
     */
    store(toStore: AccountListing): AccountListing;

    /**
     * Updates a persisted DTO
     * 
     * @param {AccountListing} toUpdate - The DTO to update
     * @return {AccountListing} The updated DTO
     */
    update(toUpdate: AccountListing): AccountListing;
}

/**
 * Service for processing accounts
 */
export interface AccountScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {Account} The activated DTO
     */
    activate(idToActivate: Long): Account;

    /**
     * Persists a DTO
     * 
     * @param {Account} toCreate - The DTO to persist
     * @return {Account} The persisted DTO
     */
    create(toCreate: Account): Account;

    /**
     * Creates an address
     * 
     * @param {Long} accountId - ID of an account
     * @param {AccountAddress} address - The address to create
     * @return {AccountAddress} The created address
     */
    createAddress(accountId: Long, address: AccountAddress): AccountAddress;

    /**
     * Creates a bank detail
     * 
     * @param {Long} accountId - ID of the account
     * @param {AccountBankdetail} bankdetail - The bank detail to create
     * @return {AccountBankdetail} The created bank detail
     */
    createBankdetail(accountId: Long, bankdetail: AccountBankdetail): AccountBankdetail;

    /**
     * Creates a DTO from a template
     * 
     * @param {string} templateName - Name of a template
     * @return {Account} The created DTO
     */
    createNewDtoByTemplate(templateName: string): Account | null;

    /**
     * Creates a DTO from a template
     * 
     * @param {Long} templateId - ID of a template
     * @return {Account} The created DTO if the template exists, otherwise null
     */
    createNewDtoByTemplateId(templateId: Long): Account | null;

    /**
     * Creates a contact person
     * 
     * @param {Long} accountId - ID of an account
     * @param {AccountPerson} person - The contact person to create
     * @return {AccountPerson} The created contact person
     */
    createPerson(accountId: Long, person: AccountPerson): AccountPerson;

    /**
     * Creates an address relation
     * 
     * @param {Long} accountId - ID of an account
     * @param {AccountRelation} relation - The address relation to create
     * @return {AccountRelation} The created address relation
     */
    createRelation(accountId: Long, relation: AccountRelation): AccountRelation;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {Account} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): Account;

    /**
     * Deletes an address
     * 
     * @param {Long} accountId - ID of an account
     * @param {Long} addressId - ID of an address
     */
    deleteAddress(accountId: Long, addressId: Long): void | null;

    /**
     * Deletes a bank detail
     * 
     * @param {Long} accountId - ID of the account
     * @param {Long} bankdetailId - ID of the bank detail
     */
    deleteBankdetail(accountId: Long, bankdetailId: Long): void | null;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Deletes a contact person
     * 
     * @param {Long} accountId - ID of an account
     * @param {Long} personId - ID of a contact person
     */
    deletePerson(accountId: Long, personId: Long): void | null;

    /**
     * Deletes an address relation
     * 
     * @param {Long} accountId - ID of an account
     * @param {Long} relationId - ID of an address relation
     */
    deleteRelation(accountId: Long, relationId: Long): void | null;

    /**
     * Reads an address
     * 
     * @param {Long} accountId - ID of an account
     * @param {Long} addressId - ID of an address
     * @return {AccountAddress} The address read
     */
    getAddress(accountId: Long, addressId: Long): AccountAddress;

    /**
     * Returns the addresses of an account (sorted)
     * 
     * @param {Long} accountId - ID of an account
     * @return {Array<AccountAddress>} Sorted list of addresses
     */
    getAddresses(accountId: Long): Array<AccountAddress>;

    /**
     * Reads a bank detail
     * 
     * @param {Long} accountId - ID of the account
     * @param {Long} bankdetailId - ID of a bank detail
     * @return {AccountBankdetail} The requested bank detail
     */
    getBankdetail(accountId: Long, bankdetailId: Long): AccountBankdetail;

    /**
     * Returns the bank details of an account
     * 
     * @param {Long} accountId - ID of the account
     * @return {Array<AccountBankdetail>} List of bank details
     */
    getBankdetails(accountId: Long): Array<AccountBankdetail>;

    /**
     * Creates a new DTO instance
     * 
     * @return {Account} The new DTO instance
     */
    getNewDto(): Account;

    /**
     * Reads a contact person
     * 
     * @param {Long} accountId - ID of an account
     * @param {Long} personId - ID of a contact person
     * @return {AccountPerson} The contact person read
     */
    getPerson(accountId: Long, personId: Long): AccountPerson;

    /**
     * Returns the contact persons of an account (sorted)
     * 
     * @param {Long} accountId - ID of an account
     * @return {Array<AccountPerson>} Sorted list of contact persons
     */
    getPersons(accountId: Long): Array<AccountPerson>;

    /**
     * Reads an address relation
     * 
     * @param {Long} accountId - ID of an account
     * @param {Long} relationId - ID of an address relation
     * @return {AccountRelation} The address relation read
     */
    getRelation(accountId: Long, relationId: Long): AccountRelation;

    /**
     * Returns the address relations of an account
     * 
     * @param {Long} accountId - ID of an account
     * @return {Array<AccountRelation>} List of address relations
     */
    getRelations(accountId: Long): Array<AccountRelation>;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<Account>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<Account>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {Account} The DTO read
     */
    readById(id: Long): Account;

    /**
     * Sends a notification based on the account
     * 
     * @param {Long} accountId - 
     * @param {ScriptOutputRequest} outputRequest - 
     */
    sendNotification(accountId: Long | null, outputRequest: ScriptOutputRequest | null): void | null;

    /**
     * Persists a DTO
     * 
     * @param {Account} toStore - The DTO to persist
     * @return {Account} The persisted DTO
     */
    store(toStore: Account): Account;

    /**
     * Updates a persisted DTO
     * 
     * @param {Account} toUpdate - The DTO to update
     * @return {Account} The updated DTO
     */
    update(toUpdate: Account): Account;

    /**
     * Updates an address
     * 
     * @param {Long} accountId - ID of an account
     * @param {AccountAddress} address - The address to update
     * @return {AccountAddress} The updated address
     */
    updateAddress(accountId: Long, address: AccountAddress): AccountAddress;

    /**
     * Updates a bank detail
     * 
     * @param {Long} accountId - ID of an account
     * @param {AccountBankdetail} bankdetail - The bank detail to update
     * @return {AccountBankdetail} The updated bank detail
     */
    updateBankdetail(accountId: Long, bankdetail: AccountBankdetail): AccountBankdetail;

    /**
     * Updates a contact person
     * 
     * @param {Long} accountId - ID of an account
     * @param {AccountPerson} person - The contact person to update
     * @return {AccountPerson} The updated contact person
     */
    updatePerson(accountId: Long, person: AccountPerson): AccountPerson;

    /**
     * Updates an address relation
     * 
     * @param {Long} accountId - ID of an account
     * @param {AccountRelation} relation - The address relation to update
     * @return {AccountRelation} The updated address relation
     */
    updateRelation(accountId: Long, relation: AccountRelation): AccountRelation;
}

/**
 * Service for processing article-customer relations in scripts
 */
export interface ArticleCustomerScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {ArticleCustomer} The activated DTO
     */
    activate(idToActivate: Long): ArticleCustomer;

    /**
     * Persists a DTO
     * 
     * @param {ArticleCustomer} toCreate - The DTO to persist
     * @return {ArticleCustomer} The persisted DTO
     */
    create(toCreate: ArticleCustomer): ArticleCustomer;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {ArticleCustomer} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): ArticleCustomer;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {ArticleCustomer} The new DTO instance
     */
    getNewDto(): ArticleCustomer;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<ArticleCustomer>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<ArticleCustomer>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {ArticleCustomer} The DTO read
     */
    readById(id: Long): ArticleCustomer;

    /**
     * Persists a DTO
     * 
     * @param {ArticleCustomer} toStore - The DTO to persist
     * @return {ArticleCustomer} The persisted DTO
     */
    store(toStore: ArticleCustomer): ArticleCustomer;

    /**
     * Updates a persisted DTO
     * 
     * @param {ArticleCustomer} toUpdate - The DTO to update
     * @return {ArticleCustomer} The updated DTO
     */
    update(toUpdate: ArticleCustomer): ArticleCustomer;
}

/**
 * Service for processing article listings in scripts
 */
export interface ArticleListingScriptingService {

    /**
     * Creates a listing
     * 
     * @param {Long} articleId - ID of the article
     * @param {ArticleListing} articleListing - Listing to be created
     * @param {string} languageCode - Language to be used
     * @return {ArticleListing} The created listing
     */
    create(articleId: Long, articleListing: ArticleListing, languageCode: string): ArticleListing;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new ArticleListing instance
     * 
     * @return {ArticleListing} The new ArticleListing instance
     */
    getNewDto(): ArticleListing;

    /**
     * Reads all listings of an article
     * 
     * @param {Long} articleId - ID of the article
     * @return {Array<ArticleListing>} List of listings
     */
    readAllByArticleId(articleId: Long): Array<ArticleListing>;

    /**
     * Reads all listings of an article with texts in the language languageCode
     * 
     * @param {Long} articleId - ID of the article
     * @param {string} languageCode - Language to be used
     * @return {Array<ArticleListing>} List of listings
     */
    readAllByArticleId(articleId: Long, languageCode: string): Array<ArticleListing>;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<ArticleListing>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<ArticleListing>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {ArticleListing} The DTO read
     */
    readById(id: Long): ArticleListing;

    /**
     * Reads an article listing with texts in the language languageCode
     * 
     * @param {Long} listingId - ID of the listing to be read
     * @param {string} languageCode - Language to be used
     * @return {ArticleListing} The article listing read
     */
    readById(listingId: Long, languageCode: string): ArticleListing;

    /**
     * Updates a listing
     * 
     * @param {Long} listingId - ID of the listing
     * @param {ArticleListing} articleListing - Listing to be updated
     * @param {string} languageCode - Language to be used
     * @return {ArticleListing} The updated listing
     */
    update(listingId: Long, articleListing: ArticleListing, languageCode: string): ArticleListing;
}

/**
 * Service for processing articles in scripts
 */
export interface ArticleScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {Article} The activated DTO
     */
    activate(idToActivate: Long): Article;

    /**
     * Adds information for printing labels of an article to a label print batch
     * 
     * @param {string} batchIdentifier - ID of the label print batch
     * @param {Long} articleId - ID of the article to be printed
     */
    addLabelToPrintBatch(batchIdentifier: string, articleId: Long): void | null;

    /**
     * Adds information for printing labels of an article to a label print batch
     * 
     * @param {string} batchIdentifier - ID of the label print batch
     * @param {Long} articleId - ID of the article to be printed
     * @param {number} labelCount - Number of labels to be printed
     */
    addLabelToPrintBatch(batchIdentifier: string, articleId: Long, labelCount: number): void | null;

    /**
     * Adds information for printing labels of an article to a label print batch
     * 
     * @param {string} batchIdentifier - ID of the label print batch
     * @param {Long} articleId - ID of the article to be printed
     * @param {Long} articleSerialNumberId - ID of the serial number to be printed
     * @param {number} labelCount - Number of labels to be printed
     */
    addLabelToPrintBatch(batchIdentifier: string, articleId: Long, articleSerialNumberId: Long | null, labelCount: number): void | null;

    /**
     * Persists an article. The texts are saved in the language of the own address.
     * 
     * @param {Article} toCreate - The article to be persisted
     * @return {Article} The persisted article
     */
    create(toCreate: Article): Article;

    /**
     * Persists an article. The texts are saved in the language {@code languageCode}.
     * 
     * @param {Article} toCreate - The article to be persisted
     * @param {string} languageCode - The language to use
     * @return {Article} The persisted article
     */
    create(toCreate: Article, languageCode: string): Article;

    /**
     * Persists a main article and the associated bundle articles.
     * The texts are saved in the language of the own address.
     * 
     * @param {Article} toCreate - The article to be persisted
     * @param {Long} bundleSchemaId - ID of the bundle schema to be used as a template
     * @param {boolean} useSameNumberForAllArticles - Use the same article number for all bundle articles?
     * @return {Article} The saved main article
     */
    create(toCreate: Article, bundleSchemaId: Long, useSameNumberForAllArticles: boolean): Article;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {Article} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): Article;

    /**
     * Deletes an article
     * 
     * @param {Long} articleId - ID of the article to be deleted
     */
    deleteById(articleId: Long): void | null;

    /**
     * Deletes a listing of an article
     * 
     * @param {Long} articleId - ID of the article whose listing is to be deleted
     * @param {Long} listingId - ID of the listing to be deleted
     */
    deleteListingById(articleId: Long, listingId: Long): void | null;

    /**
     * Executes a label print batch
     * 
     * @param {string} batchIdentifier - ID of the label print batch
     */
    executeLabelPrintBatch(batchIdentifier: string): void | null;

    /**
     * Executes a label print batch
     * 
     * @param {string} batchIdentifier - ID of the label print batch
     * @param {string} reportGroupIdentifier - Name of a label report group
     */
    executeLabelPrintBatch(batchIdentifier: string, reportGroupIdentifier: string | null): void | null;

    /**
     * Reads an article by its article number with texts in the language of the own address
     * 
     * @param {string} articleNumber - An article number
     * @return {Article} The article read or null
     */
    findByNumber(articleNumber: string): Article | null;

    /**
     * Reads an article by its article number with texts in the language languageCode
     * 
     * @param {string} articleNumber - An article number
     * @param {string} languageCode - Language to be used
     * @return {Article} The article read or null
     */
    findByNumber(articleNumber: string, languageCode: string): Article | null;

    /**
     * Returns the purchase discounts of an article
     * 
     * @param {Long} articleId - ID of an article
     * @return {Array<ProductPrice>} Purchase discounts of an article
     */
    getArticlePurchaseDiscounts(articleId: Long): Array<ProductPrice>;

    /**
     * Returns the purchase prices of an article
     * 
     * @param {Long} articleId - ID of an article
     * @return {Array<ProductPrice>} Purchase prices of an article
     */
    getArticlePurchasePrices(articleId: Long): Array<ProductPrice>;

    /**
     * Returns the sales discounts of an article
     * 
     * @param {Long} articleId - ID of an article
     * @return {Array<ProductPrice>} Sales discounts of an article
     */
    getArticleSalesDiscounts(articleId: Long): Array<ProductPrice>;

    /**
     * Returns the sales prices of an article
     * 
     * @param {Long} articleId - ID of an article
     * @return {Array<ProductPrice>} Sales prices of an article
     */
    getArticleSalesPrices(articleId: Long): Array<ProductPrice>;

    /**
     * Creates a new Article instance
     * 
     * @return {Article} The new Article instance
     */
    getNewDto(): Article;

    /**
     * Generates the ID for a new label print batch
     * 
     * @return {string} ID of a new label print batch
     */
    newLabelPrintBatchIdentifier(): string;

    /**
     * Reads an article with texts in the language of the own address
     * 
     * @param {Long} id - ID of the article to be read
     * @return {Article} The article read
     */
    readById(id: Long): Article;

    /**
     * Reads an article with texts in the language specified by languageCode
     * 
     * @param {Long} id - ID of the article to be read
     * @param {string} languageCode - Language to be used
     * @return {Article} The article read
     */
    readById(id: Long, languageCode: string): Article;

    /**
     * Reads an article by its article number with texts in the language of the own address
     * 
     * @param {string} articleNumber - An article number
     * @return {Article} The article read
     */
    readByNumber(articleNumber: string): Article;

    /**
     * Reads an article by its article number with texts in the language languageCode
     * 
     * @param {string} articleNumber - An article number
     * @param {string} languageCode - Language to be used
     * @return {Article} The article read
     */
    readByNumber(articleNumber: string, languageCode: string): Article;

    /**
     * Persists an article. The texts are saved in the language of the own address.
     * 
     * @param {Article} toStore - The article to be persisted
     * @return {Article} The persisted article
     */
    store(toStore: Article): Article;

    /**
     * Persists an article. The texts are saved in the language {@code languageCode}.
     * 
     * @param {Article} toStore - The article to be persisted
     * @param {string} languageCode - The language to use
     * @return {Article} The persisted article
     */
    store(toStore: Article, languageCode: string): Article;

    /**
     * Updates an article. The texts are saved in the language of the own address.
     * 
     * @param {Article} toUpdate - The article to be persisted
     * @return {Article} The updated article
     */
    update(toUpdate: Article): Article;

    /**
     * Updates an article. The texts are saved in the language {@code languageCode}.
     * 
     * @param {Article} toUpdate - The article to be persisted
     * @param {string} languageCode - The language to use
     * @return {Article} The updated article
     */
    update(toUpdate: Article, languageCode: string): Article;
}

/**
 * Service for processing article-storage relations in scripts
 */
export interface ArticleStorageScriptingService {

    /**
     * Persists a DTO
     * 
     * @param {ArticleStorage} toCreate - The DTO to persist
     * @return {ArticleStorage} The persisted DTO
     */
    create(toCreate: ArticleStorage): ArticleStorage;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {ArticleStorage} The new DTO instance
     */
    getNewDto(): ArticleStorage;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<ArticleStorage>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<ArticleStorage>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {ArticleStorage} The DTO read
     */
    readById(id: Long): ArticleStorage;

    /**
     * Persists a DTO
     * 
     * @param {ArticleStorage} toStore - The DTO to persist
     * @return {ArticleStorage} The persisted DTO
     */
    store(toStore: ArticleStorage): ArticleStorage;

    /**
     * Updates a persisted DTO
     * 
     * @param {ArticleStorage} toUpdate - The DTO to update
     * @return {ArticleStorage} The updated DTO
     */
    update(toUpdate: ArticleStorage): ArticleStorage;
}

/**
 * Service for processing article-supplier relations in scripts
 */
export interface ArticleSupplierScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {ArticleSupplier} The activated DTO
     */
    activate(idToActivate: Long): ArticleSupplier;

    /**
     * Persists a DTO
     * 
     * @param {ArticleSupplier} toCreate - The DTO to persist
     * @return {ArticleSupplier} The persisted DTO
     */
    create(toCreate: ArticleSupplier): ArticleSupplier;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {ArticleSupplier} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): ArticleSupplier;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {ArticleSupplier} The new DTO instance
     */
    getNewDto(): ArticleSupplier;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<ArticleSupplier>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<ArticleSupplier>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {ArticleSupplier} The DTO read
     */
    readById(id: Long): ArticleSupplier;

    /**
     * Persists a DTO
     * 
     * @param {ArticleSupplier} toStore - The DTO to persist
     * @return {ArticleSupplier} The persisted DTO
     */
    store(toStore: ArticleSupplier): ArticleSupplier;

    /**
     * Updates a persisted DTO
     * 
     * @param {ArticleSupplier} toUpdate - The DTO to update
     * @return {ArticleSupplier} The updated DTO
     */
    update(toUpdate: ArticleSupplier): ArticleSupplier;
}

/**
 * Service for processing assets in scripts
 */
export interface AssetScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {Asset} The activated DTO
     */
    activate(idToActivate: Long): Asset;

    /**
     * Persists a DTO
     * 
     * @param {Asset} toCreate - The DTO to persist
     * @return {Asset} The persisted DTO
     */
    create(toCreate: Asset): Asset;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {Asset} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): Asset;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {Asset} The new DTO instance
     */
    getNewDto(): Asset;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<Asset>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<Asset>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {Asset} The DTO read
     */
    readById(id: Long): Asset;

    /**
     * Persists a DTO
     * 
     * @param {Asset} toStore - The DTO to persist
     * @return {Asset} The persisted DTO
     */
    store(toStore: Asset): Asset;

    /**
     * Updates a persisted DTO
     * 
     * @param {Asset} toUpdate - The DTO to update
     * @return {Asset} The updated DTO
     */
    update(toUpdate: Asset): Asset;
}

/**
 * Service for processing asset types in scripts
 */
export interface AssetTypeScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {AssetType} The activated DTO
     */
    activate(idToActivate: Long): AssetType;

    /**
     * Persists a DTO
     * 
     * @param {AssetType} toCreate - The DTO to persist
     * @return {AssetType} The persisted DTO
     */
    create(toCreate: AssetType): AssetType;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {AssetType} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): AssetType;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {AssetType} The new DTO instance
     */
    getNewDto(): AssetType;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<AssetType>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<AssetType>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {AssetType} The DTO read
     */
    readById(id: Long): AssetType;

    /**
     * Persists a DTO
     * 
     * @param {AssetType} toStore - The DTO to persist
     * @return {AssetType} The persisted DTO
     */
    store(toStore: AssetType): AssetType;

    /**
     * Updates a persisted DTO
     * 
     * @param {AssetType} toUpdate - The DTO to update
     * @return {AssetType} The updated DTO
     */
    update(toUpdate: AssetType): AssetType;
}

/**
 * Service for processing article-bundle relations in scripts
 */
export interface BundleSchemaScriptingService {

    /**
     * Persists a DTO
     * 
     * @param {BundleSchema} toCreate - The DTO to persist
     * @return {BundleSchema} The persisted DTO
     */
    create(toCreate: BundleSchema): BundleSchema;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Returns the information for splitting and merging an article into its directly adjacent bundles
     * 
     * @param {Long} articleId - An article ID
     * @return {ArticleBundleConversionInfo} The information for splitting and merging
     */
    getArticleBundleConversionInfo(articleId: Long): ArticleBundleConversionInfo;

    /**
     * Creates a new DTO instance
     * 
     * @return {BundleSchema} The new DTO instance
     */
    getNewDto(): BundleSchema;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<BundleSchema>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<BundleSchema>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {BundleSchema} The DTO read
     */
    readById(id: Long): BundleSchema;

    /**
     * Persists a DTO
     * 
     * @param {BundleSchema} toStore - The DTO to persist
     * @return {BundleSchema} The persisted DTO
     */
    store(toStore: BundleSchema): BundleSchema;

    /**
     * Updates a persisted DTO
     * 
     * @param {BundleSchema} toUpdate - The DTO to update
     * @return {BundleSchema} The updated DTO
     */
    update(toUpdate: BundleSchema): BundleSchema;
}

/**
 * Service for processing commission assignments
 */
export interface CommissionAssignmentScriptingService {

    /**
     * Persists a DTO
     * 
     * @param {CommissionAssignment} toCreate - The DTO to persist
     * @return {CommissionAssignment} The persisted DTO
     */
    create(toCreate: CommissionAssignment): CommissionAssignment;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Returns the commission assignments of an account
     * 
     * @param {Long} accountId - ID of an account
     * @return {Array<CommissionAssignment>} List of commission assignments
     */
    findAllByAccountId(accountId: Long): Array<CommissionAssignment>;

    /**
     * Returns the commission assignments of a sales agent
     * 
     * @param {Long} salesAgentId - ID of a sales agent account
     * @return {Array<CommissionAssignment>} List of commission assignments
     */
    findAllBySalesAgentId(salesAgentId: Long): Array<CommissionAssignment>;

    /**
     * Creates a new DTO instance
     * 
     * @return {CommissionAssignment} The new DTO instance
     */
    getNewDto(): CommissionAssignment;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<CommissionAssignment>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<CommissionAssignment>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {CommissionAssignment} The DTO read
     */
    readById(id: Long): CommissionAssignment;

    /**
     * Persists a DTO
     * 
     * @param {CommissionAssignment} toStore - The DTO to persist
     * @return {CommissionAssignment} The persisted DTO
     */
    store(toStore: CommissionAssignment): CommissionAssignment;

    /**
     * Updates a persisted DTO
     * 
     * @param {CommissionAssignment} toUpdate - The DTO to update
     * @return {CommissionAssignment} The updated DTO
     */
    update(toUpdate: CommissionAssignment): CommissionAssignment;
}

/**
 * Service for processing CRM activities
 */
export interface CrmActivityScriptingService {

    /**
     * Persists a DTO
     * 
     * @param {CrmActivity} toCreate - The DTO to persist
     * @return {CrmActivity} The persisted DTO
     */
    create(toCreate: CrmActivity): CrmActivity;

    /**
     * Creates a new instance of CrmObjectRef
     * 
     * @return {CrmObjectRef} The created instance
     */
    createCrmObjectRef(): CrmObjectRef;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Finds an activity type by its ID
     * 
     * @param {Long} typeId - ID of an activity type
     * @return {CrmActivityType} The activity type found
     */
    findTypeById(typeId: Long): CrmActivityType;

    /**
     * Finds an activity type by its label
     * 
     * @param {string} typeLabel - Label of an activity type
     * @return {CrmActivityType} The activity type found
     */
    findTypeByLabel(typeLabel: string): CrmActivityType;

    /**
     * Creates a new DTO instance
     * 
     * @return {CrmActivity} The new DTO instance
     */
    getNewDto(): CrmActivity;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<CrmActivity>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<CrmActivity>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {CrmActivity} The DTO read
     */
    readById(id: Long): CrmActivity;

    /**
     * Persists a DTO
     * 
     * @param {CrmActivity} toStore - The DTO to persist
     * @return {CrmActivity} The persisted DTO
     */
    store(toStore: CrmActivity): CrmActivity;

    /**
     * Updates a persisted DTO
     * 
     * @param {CrmActivity} toUpdate - The DTO to update
     * @return {CrmActivity} The updated DTO
     */
    update(toUpdate: CrmActivity): CrmActivity;
}

/**
 * Service for processing deals
 */
export interface CrmDealScriptingService {

    /**
     * Persists a DTO
     * 
     * @param {CrmDeal} toCreate - The DTO to persist
     * @return {CrmDeal} The persisted DTO
     */
    create(toCreate: CrmDeal): CrmDeal;

    /**
     * Creates a new instance of CrmObjectRef
     * 
     * @return {CrmObjectRef} The created instance
     */
    createCrmObjectRef(): CrmObjectRef;

    /**
     * Creates a DTO from a template
     * 
     * @param {string} templateName - Name of a template
     * @return {CrmDeal} The created DTO
     */
    createNewDtoByTemplate(templateName: string): CrmDeal | null;

    /**
     * Creates a DTO from a template
     * 
     * @param {Long} templateId - ID of a template
     * @return {CrmDeal} The created DTO if the template exists, otherwise null
     */
    createNewDtoByTemplateId(templateId: Long): CrmDeal | null;

    /**
     * Marks a deal as won. The deal is closed with a positive outcome.
     * 
     * @param {Long} dealId - ID of a deal
     * @param {Long} positiveClosingReasonId - ID of a positive deal closing reason
     * @return {CrmDeal} The won deal
     */
    dealWon(dealId: Long, positiveClosingReasonId: Long): CrmDeal;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Finds the final state
     * 
     * @param {Long} typeId - ID of a CRM type
     * @return {CrmState} The final state
     */
    findFinalState(typeId: Long): CrmState;

    /**
     * Finds a CRM priority by its ID
     * 
     * @param {Long} priorityId - ID of the requested priority
     * @return {CrmPriority} The priority found
     */
    findPriorityById(priorityId: Long): CrmPriority;

    /**
     * Finds a CRM priority by its label
     * 
     * @param {string} priorityLabel - Label of the requested priority
     * @return {CrmPriority} The priority found
     */
    findPriorityByLabel(priorityLabel: string): CrmPriority;

    /**
     * Finds a CRM priority by its priority type
     * 
     * @param {ECrmPriorityType} priorityType - Type of the requested priority
     * @return {CrmPriority} The priority found
     */
    findPriorityByType(priorityType: ECrmPriorityType): CrmPriority;

    /**
     * Finds the start state
     * 
     * @param {Long} typeId - ID of a CRM type
     * @return {CrmState} The start state
     */
    findStartState(typeId: Long): CrmState;

    /**
     * Finds a CRM state by its ID
     * 
     * @param {Long} stateId - ID of the requested state
     * @return {CrmState} The state found
     */
    findStateById(stateId: Long): CrmState;

    /**
     * Finds a CRM state by its label
     * 
     * @param {string} stateLabel - Label of the requested state
     * @param {Long} typeId - ID of the CRM subtype
     * @return {CrmState} The state found
     */
    findStateByLabel(stateLabel: string, typeId: Long): CrmState;

    /**
     * Finds a deal topic by its ID
     * 
     * @param {Long} topicId - ID of the requested deal topic
     * @return {CrmDealTopic} The deal topic found
     */
    findTopicById(topicId: Long): CrmDealTopic;

    /**
     * Finds a deal topic by its label
     * 
     * @param {string} label - Label of the requested deal topic
     * @return {CrmDealTopic} The deal topic found
     */
    findTopicByLabel(label: string): CrmDealTopic;

    /**
     * Finds a CRM type by its ID
     * 
     * @param {Long} typeId - ID of the requested type
     * @return {CrmSubType} The type found
     */
    findTypeById(typeId: Long): CrmSubType;

    /**
     * Finds a CRM type by its label
     * 
     * @param {string} typeLabel - Label of the requested type
     * @return {CrmSubType} The type found
     */
    findTypeByLabel(typeLabel: string): CrmSubType;

    /**
     * Creates a new DTO instance
     * 
     * @return {CrmDeal} The new DTO instance
     */
    getNewDto(): CrmDeal;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<CrmDeal>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<CrmDeal>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {CrmDeal} The DTO read
     */
    readById(id: Long): CrmDeal;

    /**
     * Creates an output using the notification module for deals
     * 
     * @param {Long} dealId - ID of a deal
     * @param {ScriptOutputRequest} outputRequest - The output request
     * @param {DealNotificationEventConfig} eventConfig - Reason for the notification
     */
    sendNotification(dealId: Long, outputRequest: ScriptOutputRequest, eventConfig: DealNotificationEventConfig): void | null;

    /**
     * Persists a DTO
     * 
     * @param {CrmDeal} toStore - The DTO to persist
     * @return {CrmDeal} The persisted DTO
     */
    store(toStore: CrmDeal): CrmDeal;

    /**
     * Updates a persisted DTO
     * 
     * @param {CrmDeal} toUpdate - The DTO to update
     * @return {CrmDeal} The updated DTO
     */
    update(toUpdate: CrmDeal): CrmDeal;
}

/**
 * Management of CRM document references
 */
export interface CrmDocumentRefScriptingService {

    /**
     * Creates a CRM document reference with reference type NONE
     * 
     * @param {Long} crmId - ID of a CRM object
     * @param {ECrmType} crmType - Type of a CRM object
     * @param {Long} documentId - ID of a document
     */
    addDocumentRef(crmId: Long, crmType: ECrmType, documentId: Long): void | null;

    /**
     * Creates a CRM document reference
     * 
     * @param {Long} crmId - ID of a CRM object
     * @param {ECrmType} crmType - Type of a CRM object
     * @param {Long} documentId - ID of a document
     * @param {ECrmSpecialDocumentRefType} specialRefType - Reference type
     */
    addDocumentRef(crmId: Long, crmType: ECrmType, documentId: Long, specialRefType: ECrmSpecialDocumentRefType): void | null;

    /**
     * Returns the CRM document references of a document
     * 
     * @param {Long} documentId - ID of a document
     * @return {CrmTypedDocumentRefList} List of CRM document references
     */
    readAllByDocumentId(documentId: Long): CrmTypedDocumentRefList;
}

/**
 * Service for processing projects
 */
export interface CrmProjectScriptingService {

    /**
     * Persists a DTO
     * 
     * @param {CrmProject} toCreate - The DTO to persist
     * @return {CrmProject} The persisted DTO
     */
    create(toCreate: CrmProject): CrmProject;

    /**
     * Creates a new instance of CrmObjectRef
     * 
     * @return {CrmObjectRef} The created instance
     */
    createCrmObjectRef(): CrmObjectRef;

    /**
     * Creates a DTO from a template
     * 
     * @param {string} templateName - Name of a template
     * @return {CrmProject} The created DTO
     */
    createNewDtoByTemplate(templateName: string): CrmProject | null;

    /**
     * Creates a DTO from a template
     * 
     * @param {Long} templateId - ID of a template
     * @return {CrmProject} The created DTO if the template exists, otherwise null
     */
    createNewDtoByTemplateId(templateId: Long): CrmProject | null;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Finds the final state
     * 
     * @param {Long} typeId - ID of a CRM type
     * @return {CrmState} The final state
     */
    findFinalState(typeId: Long): CrmState;

    /**
     * Finds a CRM priority by its ID
     * 
     * @param {Long} priorityId - ID of the requested priority
     * @return {CrmPriority} The priority found
     */
    findPriorityById(priorityId: Long): CrmPriority;

    /**
     * Finds a CRM priority by its label
     * 
     * @param {string} priorityLabel - Label of the requested priority
     * @return {CrmPriority} The priority found
     */
    findPriorityByLabel(priorityLabel: string): CrmPriority;

    /**
     * Finds a CRM priority by its priority type
     * 
     * @param {ECrmPriorityType} priorityType - Type of the requested priority
     * @return {CrmPriority} The priority found
     */
    findPriorityByType(priorityType: ECrmPriorityType): CrmPriority;

    /**
     * Finds the start state
     * 
     * @param {Long} typeId - ID of a CRM type
     * @return {CrmState} The start state
     */
    findStartState(typeId: Long): CrmState;

    /**
     * Finds a CRM state by its ID
     * 
     * @param {Long} stateId - ID of the requested state
     * @return {CrmState} The state found
     */
    findStateById(stateId: Long): CrmState;

    /**
     * Finds a CRM state by its label
     * 
     * @param {string} stateLabel - Label of the requested state
     * @param {Long} typeId - ID of the CRM subtype
     * @return {CrmState} The state found
     */
    findStateByLabel(stateLabel: string, typeId: Long): CrmState;

    /**
     * Finds a CRM type by its ID
     * 
     * @param {Long} typeId - ID of the requested type
     * @return {CrmSubType} The type found
     */
    findTypeById(typeId: Long): CrmSubType;

    /**
     * Finds a CRM type by its label
     * 
     * @param {string} typeLabel - Label of the requested type
     * @return {CrmSubType} The type found
     */
    findTypeByLabel(typeLabel: string): CrmSubType;

    /**
     * Creates a new DTO instance
     * 
     * @return {CrmProject} The new DTO instance
     */
    getNewDto(): CrmProject;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<CrmProject>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<CrmProject>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {CrmProject} The DTO read
     */
    readById(id: Long): CrmProject;

    /**
     * Persists a DTO
     * 
     * @param {CrmProject} toStore - The DTO to persist
     * @return {CrmProject} The persisted DTO
     */
    store(toStore: CrmProject): CrmProject;

    /**
     * Updates a persisted DTO
     * 
     * @param {CrmProject} toUpdate - The DTO to update
     * @return {CrmProject} The updated DTO
     */
    update(toUpdate: CrmProject): CrmProject;
}

/**
 * Service for processing CRM tasks
 */
export interface CrmTaskScriptingService {

    /**
     * Calculates the total service time in seconds in the given documents
     * 
     * @param {Array<CrmTypedDocumentRef>} documentRefs - References to consider
     * @param {ECrmSpecialDocumentRefType} documentRefType - The reference type to consider
     * @return {number} The calculated service time in seconds
     */
    calculateServiceTime(documentRefs: Array<CrmTypedDocumentRef>, documentRefType: ECrmSpecialDocumentRefType): number;

    /**
     * Persists a DTO
     * 
     * @param {CrmTask} toCreate - The DTO to persist
     * @return {CrmTask} The persisted DTO
     */
    create(toCreate: CrmTask): CrmTask;

    /**
     * Creates a new instance of CrmObjectRef
     * 
     * @return {CrmObjectRef} The created instance
     */
    createCrmObjectRef(): CrmObjectRef;

    /**
     * Creates a DTO from a template
     * 
     * @param {string} templateName - Name of a template
     * @return {CrmTask} The created DTO
     */
    createNewDtoByTemplate(templateName: string): CrmTask | null;

    /**
     * Creates a DTO from a template
     * 
     * @param {Long} templateId - ID of a template
     * @return {CrmTask} The created DTO if the template exists, otherwise null
     */
    createNewDtoByTemplateId(templateId: Long): CrmTask | null;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Finds the final state
     * 
     * @param {Long} typeId - ID of a CRM type
     * @return {CrmState} The final state
     */
    findFinalState(typeId: Long): CrmState;

    /**
     * Finds a CRM priority by its ID
     * 
     * @param {Long} priorityId - ID of the requested priority
     * @return {CrmPriority} The priority found
     */
    findPriorityById(priorityId: Long): CrmPriority;

    /**
     * Finds a CRM priority by its label
     * 
     * @param {string} priorityLabel - Label of the requested priority
     * @return {CrmPriority} The priority found
     */
    findPriorityByLabel(priorityLabel: string): CrmPriority;

    /**
     * Finds a CRM priority by its priority type
     * 
     * @param {ECrmPriorityType} priorityType - Type of the requested priority
     * @return {CrmPriority} The priority found
     */
    findPriorityByType(priorityType: ECrmPriorityType): CrmPriority;

    /**
     * Finds the "ready to bill" state
     * 
     * @param {Long} typeId - ID of a CRM task type
     * @return {CrmState} The "ready to bill" state
     */
    findReadyToBillState(typeId: Long): CrmState;

    /**
     * Finds the start state
     * 
     * @param {Long} typeId - ID of a CRM type
     * @return {CrmState} The start state
     */
    findStartState(typeId: Long): CrmState;

    /**
     * Finds a CRM state by its ID
     * 
     * @param {Long} stateId - ID of the requested state
     * @return {CrmState} The state found
     */
    findStateById(stateId: Long): CrmState;

    /**
     * Finds a CRM state by its label
     * 
     * @param {string} stateLabel - Label of the requested state
     * @param {Long} typeId - ID of the CRM subtype
     * @return {CrmState} The state found
     */
    findStateByLabel(stateLabel: string, typeId: Long): CrmState;

    /**
     * Finds a CRM type by its ID
     * 
     * @param {Long} typeId - ID of the requested type
     * @return {CrmSubType} The type found
     */
    findTypeById(typeId: Long): CrmSubType;

    /**
     * Finds a CRM type by its label
     * 
     * @param {string} typeLabel - Label of the requested type
     * @return {CrmSubType} The type found
     */
    findTypeByLabel(typeLabel: string): CrmSubType;

    /**
     * Creates a new DTO instance
     * 
     * @return {CrmTask} The new DTO instance
     */
    getNewDto(): CrmTask;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<CrmTask>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<CrmTask>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {CrmTask} The DTO read
     */
    readById(id: Long): CrmTask;

    /**
     * Persists a DTO
     * 
     * @param {CrmTask} toStore - The DTO to persist
     * @return {CrmTask} The persisted DTO
     */
    store(toStore: CrmTask): CrmTask;

    /**
     * Updates a persisted DTO
     * 
     * @param {CrmTask} toUpdate - The DTO to update
     * @return {CrmTask} The updated DTO
     */
    update(toUpdate: CrmTask): CrmTask;
}

/**
 * Management of delivery methods
 */
export interface DeliveryMethodScriptingService {

    /**
     * Finds a delivery method by a label
     * 
     * @param {string} label - Label of a delivery method
     * @return {DeliveryMethod} The delivery method found
     */
    findByLabel(label: string): DeliveryMethod;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<DeliveryMethod>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<DeliveryMethod>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {DeliveryMethod} The DTO read
     */
    readById(id: Long): DeliveryMethod;
}

/**
 * Management of delivery terms
 */
export interface DeliveryTermScriptingService {

    /**
     * Finds a delivery term by a label
     * 
     * @param {string} label - Label of a delivery term
     * @return {DeliveryTerm} The delivery term found
     */
    findByLabel(label: string): DeliveryTerm;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<DeliveryTerm>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<DeliveryTerm>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {DeliveryTerm} The DTO read
     */
    readById(id: Long): DeliveryTerm;
}

/**
 * Service to process documents
 */
export interface DocumentScriptingService {

    /**
     * Creates a manual entry in the document log
     * 
     * @param {Long} documentId - ID of the document for which the entry is to be created
     * @param {string} protocolMessage - Text of the entry
     */
    addDocumentProtocol(documentId: Long, protocolMessage: string): void | null;

    /**
     * Cancels editing a document (transition EDIT -> SAVED)
     * 
     * @param {Long} documentId - ID of the document
     * @return {Document} The cancelled document. If the document was just created and has not been saved yet, it is deleted and {@code null} is returned.
     */
    cancel(documentId: Long): Document | null;

    /**
     * Cancels editing a document (transition EDIT -> SAVED)
     * 
     * @param {Long} documentId - ID of the document
     * @param {Array<AdditionalParameter>} additionalParameters - Additional parameters
     * @return {Document} The cancelled document. If the document was just created and has not been saved yet, it is deleted and {@code null} is returned.
     */
    cancel(documentId: Long, additionalParameters: Array<AdditionalParameter>): Document | null;

    /**
     * Cancels editing a document (transition EDIT -> SAVED)
     * 
     * @param {Long} documentId - ID of the document
     * @param {Array<AdditionalParameter>} additionalParameters - Additional parameters
     * @param {RequestDocument} requestDocument - Additional details of the document for the transition
     * @return {Document} The cancelled document. If the document was created but never saved, it is deleted and {@code null} is returned
     */
    cancel(documentId: Long, additionalParameters: Array<AdditionalParameter>, requestDocument: RequestDocument): Document | null;

    /**
     * Changes the delivery approval of an order
     * 
     * @param {Long} documentId - The identifier of the document
     * @param {boolean} approved - Whether the document should be approved for delivery
     * @return {Document} The changed document
     */
    changeDeliveryStatus(documentId: Long, approved: boolean): Document;

    /**
     * Copies a document into the given target document type
     * 
     * @param {Long} documentId - ID of the document to copy
     * @param {string} targetDocumentTypeLabel - Target document type of the copy
     * @return {Document} The copied document
     */
    copy(documentId: Long, targetDocumentTypeLabel: string): Document;

    /**
     * Copies a document into the given target document type
     * 
     * @param {Long} documentId - ID of the document to copy
     * @param {string} targetDocumentType - Target document type of the copy
     * @param {Array<AdditionalParameter>} additionalParameters - Additional parameters
     * @return {Document} The copied document
     */
    copy(documentId: Long, targetDocumentType: string, additionalParameters: Array<AdditionalParameter>): Document;

    /**
     * Copies a document into the given target document type
     * 
     * @param {Long} documentId - ID of the document to copy
     * @param {string} targetDocumentType - Target document type of the copy
     * @param {Array<AdditionalParameter>} additionalParameters - Additional parameters
     * @param {RequestDocument} requestDocument - Additional details of the copy; the target document type is set in it
     * @return {Document} The copied document
     */
    copy(documentId: Long, targetDocumentType: string, additionalParameters: Array<AdditionalParameter>, requestDocument: RequestDocument): Document | null;

    /**
     * Creates a new document
     * 
     * @param {CreateNewDocumentRequest} request - Details of the new document
     * @return {Document} The created document
     */
    create(request: CreateNewDocumentRequest): Document;

    /**
     * Creates an externally created document. The document stays in EDIT mode until saveAndFreeze is called.
     * 
     * @param {ExternalDocumentWithTaxesRequest} request - Details of the externally created document
     * @return {Document} The created document in EDIT mode
     */
    createExternalDocument(request: ExternalDocumentWithTaxesRequest): Document;

    /**
     * Dissolves a document
     * 
     * @param {Long} documentId - ID of the document to dissolve
     * @return {Document} The dissolved document
     */
    dissolve(documentId: Long): Document;

    /**
     * Dissolves a document
     * 
     * @param {Long} documentId - ID of the document to dissolve
     * @param {Array<AdditionalParameter>} additionalParameters - Additional parameters
     * @return {Document} The dissolved document
     */
    dissolve(documentId: Long, additionalParameters: Array<AdditionalParameter>): Document;

    /**
     * Dissolves a document
     * 
     * @param {Long} documentId - ID of the document to dissolve
     * @param {Array<AdditionalParameter>} additionalParameters - Additional parameters
     * @param {RequestDocument} requestDocument - Additional details of the document for the transition
     * @return {Document} The dissolved document
     */
    dissolve(documentId: Long, additionalParameters: Array<AdditionalParameter>, requestDocument: RequestDocument): Document | null;

    /**
     * Starts editing a document (transition SAVED -> EDIT)
     * 
     * @param {Long} documentId - ID of the document
     * @return {Document} The document in EDIT mode
     */
    edit(documentId: Long): Document;

    /**
     * Starts editing a document (transition SAVED -> EDIT)
     * 
     * @param {Long} documentId - ID of the document
     * @param {Array<AdditionalParameter>} additionalParameters - Additional parameters
     * @return {Document} The document in EDIT mode
     */
    edit(documentId: Long, additionalParameters: Array<AdditionalParameter>): Document;

    /**
     * Starts editing a document (transition SAVED -> EDIT)
     * 
     * @param {Long} documentId - ID of the document
     * @param {Array<AdditionalParameter>} additionalParameters - Additional parameters
     * @param {RequestDocument} requestDocument - Additional details of the document for the transition
     * @return {Document} The document in EDIT mode
     */
    edit(documentId: Long, additionalParameters: Array<AdditionalParameter>, requestDocument: RequestDocument): Document | null;

    /**
     * Creates an AdditionalParameter object
     * 
     * @param {string} key - Key of the parameter
     * @param {object} value - Value of the parameter
     * @return {AdditionalParameter} The created object
     */
    getAdditionalParameter(key: string, value: object | null): AdditionalParameter;

    /**
     * Creates a list for collecting AdditionalParameter objects
     * 
     * @return {Array<AdditionalParameter>} The created list
     */
    getAdditionalParameterList(): Array<AdditionalParameter>;

    /**
     * Creates a request object to patch a line of a document
     * 
     * @return {DocumentLinePatchRequest} The request object
     */
    getDocumentLinePatchRequest(): DocumentLinePatchRequest | null;

    /**
     * Creates a request object to patch a document
     * 
     * @return {DocumentPatchRequest} The request object
     */
    getDocumentPatchRequest(): DocumentPatchRequest | null;

    /**
     * Creates a request object for moving a document to another state
     * 
     * @return {DocumentTransferToStateRequest} The request object
     */
    getDocumentTransferToStateRequest(): DocumentTransferToStateRequest;

    /**
     * Creates a request object for transferring (or copying) a document into another document
     * 
     * @return {DocumentTransferToTypeRequest} The request object
     */
    getDocumentTransferToTypeRequest(): DocumentTransferToTypeRequest;

    /**
     * Creates a new document line object to be inserted into a document
     * 
     * @return {DocumentLine} A new document line object
     */
    getNewDocumentLine(): DocumentLine;

    /**
     * Creates a new document line booking object to be inserted into a document
     * 
     * @return {DocumentLineBooking} A new document line booking object
     */
    getNewDocumentLineBooking(): DocumentLineBooking;

    /**
     * Creates a new document discount/surcharge object to be inserted into a document or a document line
     * 
     * @return {DocumentPriceModifier} A new document discount/surcharge object
     */
    getNewDocumentPriceModifier(): DocumentPriceModifier;

    /**
     * Creates a request object for creating a new document
     * 
     * @return {CreateNewDocumentRequest} The request object
     */
    getNewDocumentRequest(): CreateNewDocumentRequest;

    /**
     * Creates a request object for updating a document
     * 
     * @return {UpdateDocumentRequest} The request object
     */
    getUpdateDocumentRequest(): UpdateDocumentRequest;

    /**
     * Partially updates the custom fields of a document. Affects only the given groups and fields, all other custom fields stay unchanged. Custom fields may also be changed for documents not in EDIT mode.
     * 
     * @param {Long} documentId - ID of the document
     * @param {JsonNode} custom - Custom fields to change as JSON object
     * @return {Document} The updated document
     */
    patchCustomFields(documentId: Long, custom: JsonNode): Document;

    /**
     * Partially updates a document. Only the fields given in the patch are changed, all other fields stay unchanged. Documents in EDIT mode accept all writable fields, other documents only the fields that may be changed after saving.
     * 
     * @param {Long} documentId - ID of the document
     * @param {DocumentPatchRequest} patchRequest - Fields of the document to change as JSON object and additional parameters
     * @return {Document} The updated document
     */
    patchDocument(documentId: Long, patchRequest: DocumentPatchRequest): Document | null;

    /**
     * Partially updates a line of a document. Only the line fields given in the patch are changed, all other fields stay unchanged. Documents in EDIT mode accept all writable line fields, other documents only the line fields that may be changed after saving.
     * 
     * @param {Long} documentId - ID of the document
     * @param {Long} documentLineId - ID of the line of the document to change
     * @param {DocumentLinePatchRequest} patchRequest - Fields of the line to change as JSON object and additional parameters
     * @return {Document} The updated document
     */
    patchDocumentLine(documentId: Long, documentLineId: Long, patchRequest: DocumentLinePatchRequest): Document | null;

    /**
     * Prints a document
     * 
     * @param {Long} documentId - ID of the document to print
     */
    print(documentId: Long): void | null;

    /**
     * Reads a document by its ID
     * 
     * @param {Long} documentId - ID of a document
     * @return {Document} The document read
     */
    readById(documentId: Long): Document;

    /**
     * Saves a document (transition EDIT -> SAVED)
     * 
     * @param {Long} documentId - ID of the document to save
     * @return {Document} The saved document
     */
    save(documentId: Long): Document;

    /**
     * Saves a document (transition EDIT -> SAVED)
     * 
     * @param {Long} documentId - ID of the document to save
     * @param {Array<AdditionalParameter>} additionalParameters - Additional parameters
     * @return {Document} The saved document
     */
    save(documentId: Long, additionalParameters: Array<AdditionalParameter>): Document;

    /**
     * Saves a document (transition EDIT -> SAVED)
     * 
     * @param {Long} documentId - ID of the document to save
     * @param {Array<AdditionalParameter>} additionalParameters - Additional parameters
     * @param {RequestDocument} requestDocument - Additional details of the document for the transition, e.g. the delivery approval
     * @return {Document} The saved document
     */
    save(documentId: Long, additionalParameters: Array<AdditionalParameter>, requestDocument: RequestDocument): Document | null;

    /**
     * Completes an externally created document and freezes it. A document that is no longer in EDIT mode is only frozen.
     * 
     * @param {Long} documentId - ID of the externally created document
     * @return {Document} The frozen document
     */
    saveAndFreeze(documentId: Long): Document;

    /**
     * Sends a document via email
     * 
     * @param {Long} documentId - ID of the document to send
     */
    sendViaMail(documentId: Long): void | null;

    /**
     * Sends a document via email
     * 
     * @param {Long} documentId - ID of the document to send
     * @param {string} reportGroupIdentifier - 
     */
    sendViaMail(documentId: Long, reportGroupIdentifier: string | null): void | null;

    /**
     * Transfers a document to another state
     * 
     * @param {DocumentTransferToStateRequest} request - Request for the transition to the desired target state
     * @return {Document} The changed document - can be null, if the document was cancelled and deleted automatically
     */
    transferToState(request: DocumentTransferToStateRequest): Document | null;

    /**
     * Transfers (or copies) a document into another document
     * 
     * @param {DocumentTransferToTypeRequest} request - Request for transferring a document
     * @return {Document} The new document
     */
    transferToType(request: DocumentTransferToTypeRequest): Document;

    /**
     * Updates a document
     * 
     * @param {UpdateDocumentRequest} request - Details of the document to update
     * @return {Document} The updated document
     */
    update(request: UpdateDocumentRequest): Document;

    /**
     * Sets the tags of a document. The given tags completely replace the current assignment: tags not given are removed, an empty list removes all tags. The document does not need to be in EDIT mode, its content and state stay unchanged. The change is logged in the document protocol.
     * 
     * @param {Long} documentId - ID of the document
     * @param {Array<Long>} tagIds - IDs of all tags the document shall have afterwards; an empty list removes all tags
     * @return {Document} The updated document
     */
    updateTags(documentId: Long, tagIds: Array<Long>): Document | null;
}

/**
 * Service for processing dunning letters
 */
export interface DunningScriptingService {

    /**
     * Prints a dunning letter
     * 
     * @param {Long} dunningId - ID of the dunning letter to be printed
     */
    print(dunningId: Long): void | null;

    /**
     * Sends a dunning letter via email
     * 
     * @param {Long} dunningId - ID of the dunning letter to be sent
     */
    sendViaMail(dunningId: Long): void | null;
}

/**
 * Triggers free printing for supported output modules
 */
export interface FreePrintingScriptingService {

    /**
     * Triggers free printing for a supported output module
     * 
     * @param {string} moduleKey - Key of the output module to print
     * @param {Long} masterId - Id of the master object to print
     * @param {ScriptOutputRequest} request - The output request
     * @return {string} DMS reference of the produced output or null
     */
    printFreeReport(moduleKey: string, masterId: Long, request: ScriptOutputRequest): string | null;
}

/**
 * Requests new numbers from number ranges
 */
export interface FreeSequencerScriptingService {

    /**
     * Requests the next number of the number range and increments it
     * 
     * @param {string} freeSequencerKey - ID of a free number range
     * @return {string} The assigned number of the number range
     */
    getNextNumber(freeSequencerKey: string): string;
}

/**
 * HTTP client in scripting
 */
export interface HttpClientScriptingService {

    /**
     * Creates a new HTTP client instance without authentication
     * 
     * @return {SecureHttpClient} HTTP client without authentication
     */
    createHttpClient(): SecureHttpClient;

    /**
     * Creates a new HTTP client instance with basic auth
     * 
     * @param {string} username - User name
     * @param {string} password - Password
     * @return {SecureHttpClient} HTTP client with Basic Auth
     */
    createHttpClientWithBasicAuth(username: string, password: string): SecureHttpClient;

    /**
     * Creates a new HTTP client instance with a bearer token
     * 
     * @param {string} bearerToken - Bearer Token
     * @return {SecureHttpClient} HTTP client with bearer authentication
     */
    createHttpClientWithBearerAuth(bearerToken: string): SecureHttpClient;
}

/**
 * Logging in scripting
 */
export interface LoggingScriptingService {

    /**
     * Logs at level DEBUG
     * 
     * @param {object} toLog - Message to log
     */
    debug(toLog: object | null): void | null;

    /**
     * Logs at level ERROR
     * 
     * @param {object} toLog - Message to log
     */
    error(toLog: object | null): void | null;

    /**
     * Logs at level INFO
     * 
     * @param {object} toLog - Message/data to log
     */
    info(toLog: object): void | null;

    /**
     * Logs at level TRACE
     * 
     * @param {object} toLog - Message/data to log
     */
    trace(toLog: object): void | null;

    /**
     * Logs at level WARN
     * 
     * @param {object} toLog - Message to log
     */
    warn(toLog: object | null): void | null;
}

/**
 * Service for processing open items
 */
export interface OpenItemScriptingService {

    /**
     * Applies the payment term and payment method from the customer or supplier master data of the account to the open item and recalculates the due dates
     * 
     * @param {Long} openItemId - ID of an open item
     * @return {OpenItem} The updated open item
     */
    applyPaymentDataFromAccount(openItemId: Long): OpenItem;
}

/**
 * Management of payment methods
 */
export interface PaymentMethodScriptingService {

    /**
     * Finds a payment method by its label
     * 
     * @param {string} label - Label of a payment method
     * @return {PaymentMethod} The payment method found
     */
    findByLabel(label: string): PaymentMethod;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<PaymentMethod>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<PaymentMethod>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {PaymentMethod} The DTO read
     */
    readById(id: Long): PaymentMethod;
}

/**
 * Management of payment terms
 */
export interface PaymentTermScriptingService {

    /**
     * Returns a PaymentTermRef for a PaymentTerm
     * 
     * @param {PaymentTerm} paymentTerm - A PaymentTerm
     * @return {PaymentTermRef} A PaymentTermRef
     */
    createPaymentTermRef(paymentTerm: PaymentTerm): PaymentTermRef;

    /**
     * Loads a PaymentTerm by its ID and returns a PaymentTermRef
     * 
     * @param {Long} id - ID of a PaymentTerm
     * @return {PaymentTermRef} A PaymentTermRef
     */
    createPaymentTermRef(id: Long): PaymentTermRef;

    /**
     * Finds a payment term by its label
     * 
     * @param {string} label - Label of a payment term
     * @return {PaymentTerm} The payment term found
     */
    findByLabel(label: string): PaymentTerm;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<PaymentTerm>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<PaymentTerm>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {PaymentTerm} The DTO read
     */
    readById(id: Long): PaymentTerm;
}

/**
 * Service for processing product groups in scripts
 */
export interface ProductGroupScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {ProductGroup} The activated DTO
     */
    activate(idToActivate: Long): ProductGroup;

    /**
     * Persists a DTO
     * 
     * @param {ProductGroup} toCreate - The DTO to persist
     * @return {ProductGroup} The persisted DTO
     */
    create(toCreate: ProductGroup): ProductGroup;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {ProductGroup} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): ProductGroup;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {ProductGroup} The new DTO instance
     */
    getNewDto(): ProductGroup;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<ProductGroup>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<ProductGroup>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {ProductGroup} The DTO read
     */
    readById(id: Long): ProductGroup;

    /**
     * Reads a product group by its label
     * 
     * @param {string} label - Label of a product group
     * @return {ProductGroup} The product group read
     */
    readByLabel(label: string): ProductGroup;

    /**
     * Persists a DTO
     * 
     * @param {ProductGroup} toStore - The DTO to persist
     * @return {ProductGroup} The persisted DTO
     */
    store(toStore: ProductGroup): ProductGroup;

    /**
     * Updates a persisted DTO
     * 
     * @param {ProductGroup} toUpdate - The DTO to update
     * @return {ProductGroup} The updated DTO
     */
    update(toUpdate: ProductGroup): ProductGroup;
}

/**
 * Service for processing main product groups in scripts
 */
export interface ProductMainGroupScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {ProductMainGroup} The activated DTO
     */
    activate(idToActivate: Long): ProductMainGroup;

    /**
     * Persists a DTO
     * 
     * @param {ProductMainGroup} toCreate - The DTO to persist
     * @return {ProductMainGroup} The persisted DTO
     */
    create(toCreate: ProductMainGroup): ProductMainGroup;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {ProductMainGroup} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): ProductMainGroup;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {ProductMainGroup} The new DTO instance
     */
    getNewDto(): ProductMainGroup;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<ProductMainGroup>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<ProductMainGroup>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {ProductMainGroup} The DTO read
     */
    readById(id: Long): ProductMainGroup;

    /**
     * Reads a main product group by its label
     * 
     * @param {string} label - Label of a main product group
     * @return {ProductMainGroup} The main product group read
     */
    readByLabel(label: string): ProductMainGroup;

    /**
     * Persists a DTO
     * 
     * @param {ProductMainGroup} toStore - The DTO to persist
     * @return {ProductMainGroup} The persisted DTO
     */
    store(toStore: ProductMainGroup): ProductMainGroup;

    /**
     * Updates a persisted DTO
     * 
     * @param {ProductMainGroup} toUpdate - The DTO to update
     * @return {ProductMainGroup} The updated DTO
     */
    update(toUpdate: ProductMainGroup): ProductMainGroup;
}

/**
 * Service for processing product prices in scripts
 */
export interface ProductPriceScriptingService {

    /**
     * Creates a new purchase price rule
     * 
     * @param {ProductDiscount} productDiscount - The purchase price rule to be created
     * @return {ProductDiscount} The created price rule
     */
    createPurchaseDiscount(productDiscount: ProductDiscount): ProductDiscount;

    /**
     * Creates a new purchase price
     * 
     * @param {ProductPrice} productPrice - The purchase price to be created
     * @return {ProductPrice} The created purchase price
     */
    createPurchasePrice(productPrice: ProductPrice): ProductPrice;

    /**
     * Creates a new sales price rule
     * 
     * @param {ProductDiscount} productDiscount - The sales price rule to be created
     * @return {ProductDiscount} The created price rule
     */
    createSalesDiscount(productDiscount: ProductDiscount): ProductDiscount;

    /**
     * Creates a new sales price
     * 
     * @param {ProductPrice} productPrice - The sales price to be created
     * @return {ProductPrice} The created sales price
     */
    createSalesPrice(productPrice: ProductPrice): ProductPrice;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to be deleted
     */
    deleteById(id: Long): void | null;

    /**
     * Deletes a price or a price rule
     * 
     * @param {Long} priceOrDiscountId - ID of a price or a price rule
     */
    deletePriceOrDiscountById(priceOrDiscountId: Long): void | null;

    /**
     * Creates a new price rule DTO instance
     * 
     * @return {ProductDiscount} The new price rule DTO instance
     */
    getNewDiscountDto(): ProductDiscount;

    /**
     * Creates a new DTO instance
     * 
     * @return {ProductPrice} The new DTO instance
     */
    getNewDto(): ProductPrice;

    /**
     * Creates a new price DTO instance
     * 
     * @return {ProductPrice} The new price DTO instance
     */
    getNewPriceDto(): ProductPrice;

    /**
     * Returns all purchase price rules of an article and account
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} accountId - ID of the account
     * @return {Array<ProductDiscount>} List of purchase price rules
     */
    getPurchaseDiscounts(articleId: Long, accountId: Long): Array<ProductDiscount>;

    /**
     * Returns all purchase price rules of an article, account and currency
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} accountId - ID of the account
     * @param {Long} currencyId - ID of the currency
     * @return {Array<ProductDiscount>} List of purchase price rules
     */
    getPurchaseDiscountsForCurrency(articleId: Long, accountId: Long, currencyId: Long): Array<ProductDiscount>;

    /**
     * Returns all purchase price rules of an account
     * 
     * @param {Long} accountId - ID of the account
     * @return {Array<ProductDiscount>} List of purchase price rules
     */
    getPurchaseDiscountsToAccount(accountId: Long): Array<ProductDiscount>;

    /**
     * Returns all purchase price rules of an article
     * 
     * @param {Long} articleId - ID of the article
     * @return {Array<ProductDiscount>} List of purchase price rules
     */
    getPurchaseDiscountsToArticle(articleId: Long): Array<ProductDiscount>;

    /**
     * Returns all purchase prices of an article and account
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} accountId - ID of the account
     * @return {Array<ProductPrice>} List of purchase prices
     */
    getPurchasePrices(articleId: Long, accountId: Long): Array<ProductPrice>;

    /**
     * Returns all purchase prices of an article, account and currency
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} accountId - ID of the account
     * @param {Long} currencyId - ID of the currency
     * @return {Array<ProductPrice>} List of purchase prices
     */
    getPurchasePricesForCurrency(articleId: Long, accountId: Long, currencyId: Long): Array<ProductPrice>;

    /**
     * Returns all purchase prices of an account
     * 
     * @param {Long} accountId - ID of the account
     * @return {Array<ProductPrice>} List of purchase prices
     */
    getPurchasePricesToAccount(accountId: Long): Array<ProductPrice>;

    /**
     * Returns all purchase prices of an article
     * 
     * @param {Long} articleId - ID of the article
     * @return {Array<ProductPrice>} List of purchase prices
     */
    getPurchasePricesToArticle(articleId: Long): Array<ProductPrice>;

    /**
     * Returns all sales price rules of an article and account
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} accountId - ID of the account
     * @return {Array<ProductDiscount>} List of sales price rules
     */
    getSalesDiscounts(articleId: Long | null, accountId: Long | null): Array<ProductDiscount>;

    /**
     * Returns all sales price rules of an article, account and currency
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} accountId - ID of the account
     * @param {Long} currencyId - ID of the currency
     * @return {Array<ProductDiscount>} List of sales price rules
     */
    getSalesDiscountsForCurrency(articleId: Long, accountId: Long, currencyId: Long): Array<ProductDiscount>;

    /**
     * Returns all sales price rules of an account
     * 
     * @param {Long} accountId - ID of the account
     * @return {Array<ProductDiscount>} List of sales price rules
     */
    getSalesDiscountsToAccount(accountId: Long): Array<ProductDiscount>;

    /**
     * Returns all sales price rules of an account and currency
     * 
     * @param {Long} accountId - ID of the account
     * @param {Long} currencyId - ID of the currency
     * @return {Array<ProductDiscount>} List of sales price rules
     */
    getSalesDiscountsToAccountForCurrency(accountId: Long, currencyId: Long): Array<ProductDiscount>;

    /**
     * Returns all account-independent sales price rules of an article
     * 
     * @param {Long} articleId - ID of the article
     * @return {Array<ProductDiscount>} List of sales price rules
     */
    getSalesDiscountsToArticle(articleId: Long): Array<ProductDiscount>;

    /**
     * Returns all account-independent sales price rules of an article and currency
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} currencyId - ID of the currency
     * @return {Array<ProductDiscount>} List of sales price rules
     */
    getSalesDiscountsToArticleForCurrency(articleId: Long, currencyId: Long): Array<ProductDiscount>;

    /**
     * Returns all sales prices of an article and account
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} accountId - ID of the account
     * @return {Array<ProductPrice>} List of sales prices
     */
    getSalesPrices(articleId: Long | null, accountId: Long | null): Array<ProductPrice>;

    /**
     * Returns all sales prices of an article, account and currency
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} accountId - ID of the account
     * @param {Long} currencyId - ID of the currency
     * @return {Array<ProductPrice>} List of sales prices
     */
    getSalesPricesForCurrency(articleId: Long, accountId: Long, currencyId: Long): Array<ProductPrice>;

    /**
     * Returns all sales prices of an account
     * 
     * @param {Long} accountId - ID of the account
     * @return {Array<ProductPrice>} List of sales prices
     */
    getSalesPricesToAccount(accountId: Long): Array<ProductPrice>;

    /**
     * Returns all sales prices of an account and currency
     * 
     * @param {Long} accountId - ID of the account
     * @param {Long} currencyId - ID of the currency
     * @return {Array<ProductPrice>} List of sales prices
     */
    getSalesPricesToAccountForCurrency(accountId: Long, currencyId: Long): Array<ProductPrice>;

    /**
     * Returns all account-independent sales prices of an article
     * 
     * @param {Long} articleId - ID of the article
     * @return {Array<ProductPrice>} List of sales prices
     */
    getSalesPricesToArticle(articleId: Long): Array<ProductPrice>;

    /**
     * Returns all account-independent sales prices of an article and currency
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} currencyId - ID of the currency
     * @return {Array<ProductPrice>} List of sales prices
     */
    getSalesPricesToArticleForCurrency(articleId: Long, currencyId: Long): Array<ProductPrice>;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - The list of price ids to read
     * @return {Array<ProductPrice>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<ProductPrice>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the price to be read
     * @return {ProductPrice} The DTO read
     */
    readById(id: Long): ProductPrice | null;

    /**
     * Reads a price rule
     * 
     * @param {Long} priceId - ID of a price rule
     * @return {ProductDiscount} The price rule read
     */
    readDiscountById(priceId: Long): ProductDiscount;

    /**
     * Reads a price
     * 
     * @param {Long} priceId - ID of a price
     * @return {ProductPrice} The price read
     */
    readPriceById(priceId: Long): ProductPrice;

    /**
     * Updates a persisted DTO
     * 
     * @param {ProductPrice} toUpdate - The entity to be updated
     * @return {ProductPrice} The updated DTO
     */
    update(toUpdate: ProductPrice): ProductPrice;

    /**
     * Updates a purchase price rule
     * 
     * @param {ProductDiscount} productDiscount - The purchase price rule to be updated
     * @return {ProductDiscount} The updated purchase price rule
     */
    updatePurchaseDiscount(productDiscount: ProductDiscount): ProductDiscount;

    /**
     * Updates a purchase price
     * 
     * @param {ProductPrice} productPrice - The purchase price to be updated
     * @return {ProductPrice} The updated purchase price
     */
    updatePurchasePrice(productPrice: ProductPrice): ProductPrice;

    /**
     * Updates a sales price rule
     * 
     * @param {ProductDiscount} productDiscount - The sales price rule to be updated
     * @return {ProductDiscount} The updated sales price rule
     */
    updateSalesDiscount(productDiscount: ProductDiscount): ProductDiscount;

    /**
     * Updates a sales price
     * 
     * @param {ProductPrice} productPrice - The sales price to be updated
     * @return {ProductPrice} The updated sales price
     */
    updateSalesPrice(productPrice: ProductPrice): ProductPrice;
}

/**
 * Service for processing products in scripts
 */
export interface ProductScriptingService {

    /**
     * Reads a product by an article ID
     * 
     * @param {Long} articleId - ID of an article belonging to the product
     * @return {Product} The product read
     */
    readByArticleId(articleId: Long): Product;

    /**
     * Reads a product by its ID
     * 
     * @param {Long} id - ID of the product to be read
     * @return {Product} The product read
     */
    readById(id: Long): Product;

    /**
     * Updates a product
     * 
     * @param {Product} toUpdate - The product to be updated
     * @return {Product} The updated product
     */
    update(toUpdate: Product): Product;
}

/**
 * Service for processing ScenarioActualValue
 */
export interface ScenarioScriptingService {

    /**
     * Creates a ScenarioActualValue
     * 
     * @param {ScenarioActualValue} toCreate - The actual value to be created
     * @return {ScenarioActualValue} The created actual value
     */
    createScenarioActualValue(toCreate: ScenarioActualValue): ScenarioActualValue;

    /**
     * Finds a ScenarioActualValue by its ID
     * 
     * @param {Long} actualValueId - ID of an actual value
     * @return {ScenarioActualValue} The ScenarioActualValue found or null
     */
    findScenarioActualValueById(actualValueId: Long): ScenarioActualValue | null;

    /**
     * Reads a list of ScenarioActualValue according to the selection
     * 
     * @param {Long} referenceId - A reference ID
     * @param {string} scenarioDimKey - Key of a scenario dimension (optional)
     * @param {string} scenarioIdentifier - Identifier of a scenario (optional)
     * @return {Array<ScenarioActualValue>} The ScenarioActualValues read
     */
    findScenarioActualValuesBySelection(referenceId: Long, scenarioDimKey: string | null, scenarioIdentifier: string | null): Array<ScenarioActualValue>;

    /**
     * Finds a scenario by its ID
     * 
     * @param {Long} scenarioId - ID of a scenario
     * @return {Scenario} The scenario found or null
     */
    findScenarioById(scenarioId: Long): Scenario | null;

    /**
     * Finds a scenario by its identifier
     * 
     * @param {string} scenarioIdentifier - Identifier of a scenario
     * @return {Scenario} The scenario found or null
     */
    findScenarioByIdentifer(scenarioIdentifier: string): Scenario | null;

    /**
     * Finds a scenario by its label
     * 
     * @param {string} scenarioLabel - Label of a scenario
     * @return {Scenario} The scenario found or null
     */
    findScenarioByLabel(scenarioLabel: string): Scenario | null;

    /**
     * Finds a scenario dimension by its ID
     * 
     * @param {Scenario} scenario - A scenario to search in
     * @param {Long} scenarioDimensionId - ID of a scenario dimension
     * @return {ScenarioDimension} The scenario dimension found or null
     */
    findScenarioDimensionById(scenario: Scenario, scenarioDimensionId: Long): ScenarioDimension | null;

    /**
     * Finds a scenario dimension by its key
     * 
     * @param {Scenario} scenario - A scenario to search in
     * @param {string} scenarioDimensionKey - Key of a scenario dimension
     * @return {ScenarioDimension} The scenario dimension found or null
     */
    findScenarioDimensionByKey(scenario: Scenario, scenarioDimensionKey: string): ScenarioDimension | null;

    /**
     * Finds a scenario dimension value by its ID
     * 
     * @param {ScenarioDimension} scenarioDimension - A scenario dimension to search in
     * @param {Long} scenarioDimensionValueId - ID of a scenario dimension value
     * @return {ScenarioDimensionValue} The scenario dimension value found or null
     */
    findScenarioDimensionValueById(scenarioDimension: ScenarioDimension, scenarioDimensionValueId: Long): ScenarioDimensionValue | null;

    /**
     * Finds a scenario dimension value by its label
     * 
     * @param {ScenarioDimension} scenarioDimension - A scenario dimension to search in
     * @param {string} scenarioDimensionValueLabel - Label of a scenario dimension value
     * @return {ScenarioDimensionValue} The scenario dimension value found or null
     */
    findScenarioDimensionValueByLabel(scenarioDimension: ScenarioDimension, scenarioDimensionValueLabel: string): ScenarioDimensionValue | null;

    /**
     * Creates a new ScenarioActualValue DTO
     * 
     * @return {ScenarioActualValue} A ScenarioActualValue DTO
     */
    getNewActualValueDTO(): ScenarioActualValue;

    /**
     * Updates a ScenarioActualValue
     * 
     * @param {ScenarioActualValue} toUpdate - The actual value to be updated
     * @return {ScenarioActualValue} The updated actual value
     */
    updateScenarioActualValue(toUpdate: ScenarioActualValue): ScenarioActualValue;
}

/**
 * Output support methods
 */
export interface ScriptOutputHelperService {

    /**
     * Creates a new output request
     * 
     * @return {ScriptOutputRequest} The request
     */
    createOutputRequest(): ScriptOutputRequest;
}

/**
 * Factory for creating writers and output streams
 */
export interface ScriptingIOFactory {

    /**
     * Creates a writer for plain text without special formatting or syntax support, using the default line break (Windows)
     * 
     * @param {ScriptingOutputStream} destination - Target stream to write to
     * @return {PlainScriptingWriter} The created writer
     */
    createPlainWriter(destination: ScriptingOutputStream): PlainScriptingWriter;

    /**
     * Like createPlainWriter(ScriptingOutputStream), but with a configurable character sequence for line breaks
     * 
     * @param {ScriptingOutputStream} destination - Target stream to write to
     * @param {ELinebreakType} linebreakType - Character sequence for a line break
     * @return {PlainScriptingWriter} The created writer
     */
    createPlainWriter(destination: ScriptingOutputStream, linebreakType: ELinebreakType): PlainScriptingWriter;

    /**
     * Creates a StringCollector that collects written data as a string
     * 
     * @return {StringCollectorOutputStream} The created StringCollector
     */
    createStringCollector(): StringCollectorOutputStream;

    /**
     * Creates an XmlWriter that writes to the given stream
     * 
     * @param {ScriptingOutputStream} destination - Target stream to write to
     * @param {string} encoding - Encoding (e.g. UTF-8)
     * @param {boolean} prettyPrint - Whether to format the output for better readability
     * @return {ScriptingXmlWriter} The created XmlWriter
     */
    createXmlWriter(destination: ScriptingOutputStream, encoding: string, prettyPrint: boolean): ScriptingXmlWriter;
}

/**
 * Services
 */
export interface ScriptingServiceList {

    /**
     * Service for processing account listings in scripts
     */
    readonly "accountListingService": AccountListingScriptingService;

    /**
     * Service for processing accounts
     */
    readonly "accountService": AccountScriptingService;

    /**
     * Service for processing article-customer relations in scripts
     */
    readonly "articleCustomerService": ArticleCustomerScriptingService;

    /**
     * Service for processing article listings in scripts
     */
    readonly "articleListingService": ArticleListingScriptingService;

    /**
     * Service for processing articles in scripts
     */
    readonly "articleService": ArticleScriptingService;

    /**
     * Service for processing article-storage relations in scripts
     */
    readonly "articleStorageService": ArticleStorageScriptingService;

    /**
     * Service for processing article-supplier relations in scripts
     */
    readonly "articleSupplierService": ArticleSupplierScriptingService;

    /**
     * Service for processing assets in scripts
     */
    readonly "assetService": AssetScriptingService;

    /**
     * Service for processing asset types in scripts
     */
    readonly "assetTypeService": AssetTypeScriptingService;

    /**
     * Service for processing article-bundle relations in scripts
     */
    readonly "bundleSchemaService": BundleSchemaScriptingService;

    /**
     * Service for processing commission assignments
     */
    readonly "commissionAssignmentService": CommissionAssignmentScriptingService;

    /**
     * Service for processing CRM activities
     */
    readonly "crmActivityService": CrmActivityScriptingService;

    /**
     * Service for processing deals
     */
    readonly "crmDealService": CrmDealScriptingService;

    /**
     * Management of CRM document references
     */
    readonly "crmDocumentRefService": CrmDocumentRefScriptingService;

    /**
     * Service for processing projects
     */
    readonly "crmProjectService": CrmProjectScriptingService;

    /**
     * Service for processing CRM tasks
     */
    readonly "crmTaskService": CrmTaskScriptingService;

    /**
     * Management of delivery methods
     */
    readonly "deliveryMethodService": DeliveryMethodScriptingService;

    /**
     * Management of delivery terms
     */
    readonly "deliveryTermService": DeliveryTermScriptingService;

    /**
     * Service to process documents
     */
    readonly "documentService": DocumentScriptingService;

    /**
     * Creates DTOs for use in the script
     */
    readonly "dtoFactory": dtoFactory;

    /**
     * Service for processing dunning letters
     */
    readonly "dunningService": DunningScriptingService;

    /**
     * Triggers free printing for supported output modules
     */
    readonly "freePrintingService": FreePrintingScriptingService;

    /**
     * Requests new numbers from number ranges
     */
    readonly "freeSequencerService": FreeSequencerScriptingService;

    /**
     * HTTP client in scripting
     */
    readonly "httpClientService": HttpClientScriptingService;

    /**
     * Factory for creating writers and output streams
     */
    readonly "ioFactory": ScriptingIOFactory;

    /**
     * Logging in scripting
     */
    readonly "logger": LoggingScriptingService;

    /**
     * Service for processing open items
     */
    readonly "openItemService": OpenItemScriptingService;

    /**
     * Output support methods
     */
    readonly "outputHelper": ScriptOutputHelperService;

    /**
     * Management of payment methods
     */
    readonly "paymentMethodService": PaymentMethodScriptingService;

    /**
     * Management of payment terms
     */
    readonly "paymentTermService": PaymentTermScriptingService;

    /**
     * Service for processing product prices in scripts
     */
    readonly "priceService": ProductPriceScriptingService;

    /**
     * Service for processing product groups in scripts
     */
    readonly "productGroupService": ProductGroupScriptingService;

    /**
     * Service for processing main product groups in scripts
     */
    readonly "productMainGroupService": ProductMainGroupScriptingService;

    /**
     * Service for processing products in scripts
     */
    readonly "productService": ProductScriptingService;

    /**
     * Service for processing ScenarioActualValue
     */
    readonly "scenarioService": ScenarioScriptingService;

    /**
     * Service for processing shelf documents
     */
    readonly "shelfDocumentService": ShelfDocumentScriptingService;

    /**
     * Service for stock queries and storage bookings in scripts
     */
    readonly "stockService": StockScriptingService;

    /**
     * Service for using tags
     */
    readonly "tagService": TagScriptingService;

    /**
     * Service for processing text enumerations
     */
    readonly "textEnumerationService": TextEnumerationScriptingService;

    /**
     * Service for processing TextTemplates in scripts
     */
    readonly "textTemplateService": TextTemplateScriptingService;

    /**
     * Reading users and user groups
     */
    readonly "userAndGroupService": UserAndGroupScriptingService;

    /**
     * Helper methods for use in scripting
     */
    readonly "utils": ScriptingUtilities;

    /**
     * Service for processing variant attribute listings in scripts
     */
    readonly "variantAttributeListingService": VariantAttributeListingScriptingService;

    /**
     * Service for processing variant attributes in scripts
     */
    readonly "variantAttributeService": VariantAttributeScriptingService;

    /**
     * Service for processing variant schemas in scripts
     */
    readonly "variantSchemaService": VariantSchemaScriptingService;

    /**
     * Service for processing variant attribute value listings in scripts
     */
    readonly "variantValueListingService": VariantValueListingScriptingService;

    /**
     * Service for processing variant values in scripts
     */
    readonly "variantValueService": VariantValueScriptingService;

    /**
     * Service to execute vql queries
     */
    readonly "vqlService": VqlScriptingService;
}

/**
 * Helper methods for use in scripting
 */
export interface ScriptingUtilities {

    /**
     * Concatenates two lists
     * 
     * @param {Array<object>} firstList - First list
     * @param {Array<object>} secondList - Second list
     * @return {Array<object>} The concatenated lists as a new list
     */
    concatLists(firstList: Array<object> | null, secondList: Array<object> | null): Array<object>;

    /**
     * Current date
     * 
     * @return {ScriptingDate} 
     */
    dateNow(): ScriptingDate;

    /**
     * Current date-time value
     * 
     * @return {ScriptingDateTime} 
     */
    dateTimeNow(): ScriptingDateTime;

    /**
     * Creates a new BigDecimal instance
     * 
     * @param {object} value - The source value
     * @return {number} A BigDecimal value
     */
    newBigDecimal(value: object): number;

    /**
     * Creates a new BigDecimal instance
     * 
     * @param {object} value - The source value
     * @param {number} scale - Number of decimal places
     * @return {number} A BigDecimal value
     */
    newBigDecimal(value: object, scale: number): number;

    /**
     * Creates an API reference
     * 
     * @param {object} source - The source object
     * @return {ApiObjectReference} The created API reference
     */
    toApiReference(source: object | null): ApiObjectReference | null;
}

/**
 * Service for processing shelf documents
 */
export interface ShelfDocumentScriptingService {

    /**
     * Creates a document. The content must be uploaded separately.
     * 
     * @param {string} fileName - File name
     * @param {string} documentTypeKey - Key of the document type
     * @return {ShelfDocument} The created document
     */
    create(fileName: string, documentTypeKey: string): ShelfDocument;

    /**
     * Creates a new attribution between a DMS document and a business object
     * 
     * @param {ShelfDocumentAttribution} attribution - The attribution to create
     * @return {ShelfDocumentAttribution} The created attribution
     */
    createAttribution(attribution: ShelfDocumentAttribution): ShelfDocumentAttribution;

    /**
     * Creates an OutputStream that uploads the written data as a file to the DMS
     * 
     * @param {Long} shelfDocumentId - ID of the document
     * @param {string} fileName - File name
     * @return {DmsOutputStream} The created OutputStream
     */
    createDmsOutputStream(shelfDocumentId: Long, fileName: string): DmsOutputStream;

    /**
     * Deletes a DMS attribution
     * 
     * @param {Long} attributionId - ID of the attribution
     */
    deleteAttribution(attributionId: Long): void | null;

    /**
     * Downloads a file from a URL and creates a new DMS document
     * 
     * @param {string} url - Download URL
     * @param {string} documentTypeKey - Key of the document type
     * @return {ShelfDocument} The newly created DMS document
     */
    downloadIntoDMS(url: string, documentTypeKey: string): ShelfDocument;

    /**
     * Downloads a file from a URL with authentication and creates a new DMS document
     * 
     * @param {string} url - Download URL
     * @param {EScriptingAuthenticationType} authenticationType - Authentication type (BASIC_AUTH, BEARER_TOKEN)
     * @param {string} authValue - Authentication value — placeholder (e.g. {{secret:myApi:token}}) or plain text. For BASIC_AUTH in the format 'username:password'.
     * @param {string} documentTypeKey - Key of the document type
     * @return {ShelfDocument} The newly created DMS document
     */
    downloadIntoDMS(url: string, authenticationType: EScriptingAuthenticationType, authValue: string, documentTypeKey: string): ShelfDocument;

    /**
     * Finds a document type by its key
     * 
     * @param {string} key - The key of a document type
     * @return {ShelfDocumentType} The document type found
     */
    findShelfDocumentTypeByKey(key: string): ShelfDocumentType;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<ShelfDocument>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<ShelfDocument>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {ShelfDocument} The DTO read
     */
    readById(id: Long): ShelfDocument;

    /**
     * Sets the deletion state of a document
     * 
     * @param {Long} shelfDocumentId - ID of the document
     * @param {EShelfDocumentDeletionState} newState - New deletion state
     */
    setDeletionState(shelfDocumentId: Long, newState: EShelfDocumentDeletionState): void | null;

    /**
     * Updates a persisted DTO
     * 
     * @param {ShelfDocument} toUpdate - The DTO to update
     * @return {ShelfDocument} The updated DTO
     */
    update(toUpdate: ShelfDocument): ShelfDocument;

    /**
     * Updates an existing DMS attribution
     * 
     * @param {ShelfDocumentAttribution} attribution - The attribution to update
     * @return {ShelfDocumentAttribution} The updated attribution
     */
    updateAttribution(attribution: ShelfDocumentAttribution): ShelfDocumentAttribution;
}

/**
 * Service for stock queries and storage bookings in scripts
 */
export interface StockScriptingService {

    /**
     * Executes a bulk stock transfer
     * 
     * @param {BulkTransferRequestApi} bulkStockTransfer - Instructions for the stock transfers
     * @return {BulkTransferResult} Result of the bulk stock transfer
     */
    bookBulkStockTransfer(bulkStockTransfer: BulkTransferRequestApi): BulkTransferResult;

    /**
     * Books a manual stock movement
     * 
     * @param {StockMovementManualApi} stockMovementManual - Information for executing the manual storage booking
     * @return {Stock} New stock of the article in the storage bin
     */
    bookManualStockMovement(stockMovementManual: StockMovementManualApi): Stock | null;

    /**
     * Books a stock transfer
     * 
     * @param {StockTransferApi} stockTransfer - Details of the stock transfer
     * @return {StockTransferResult} New stock of the article in the source and target storage bin
     */
    bookStockTransfer(stockTransfer: StockTransferApi): StockTransferResult;

    /**
     * Returns all stocks of an article in a storage bin
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} storageBinId - ID of the storage bin
     * @return {Array<Stock>} List of stocks
     */
    findAllByArticleAndStorageBin(articleId: Long, storageBinId: Long): Array<Stock>;

    /**
     * Returns all stocks of an article in a storage
     * 
     * @param {Long} articleId - ID of the article
     * @param {Long} storageId - ID of the storage
     * @return {Array<Stock>} List of stocks
     */
    findByArticleAndStorage(articleId: Long, storageId: Long): Array<Stock>;

    /**
     * Returns all stocks of an article serial number in a storage
     * 
     * @param {Long} articleSerialNumberId - ID of the article serial number
     * @param {Long} storageId - ID of the storage
     * @return {Array<Stock>} List of stocks
     */
    findByArticleSerialNumberAndStorage(articleSerialNumberId: Long, storageId: Long): Array<Stock>;

    /**
     * Returns the stock of an article serial number in a storage bin
     * 
     * @param {Long} articleSerialNumberId - ID of the article serial number
     * @param {Long} storageBinId - ID of the storage bin
     * @return {Stock} The stock found, if any
     */
    findByArticleSerialNumberAndStorageBin(articleSerialNumberId: Long, storageBinId: Long): Stock | null;
}

/**
 * Service for using tags
 */
export interface TagScriptingService {

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<TagDto>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<TagDto>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {TagDto} The DTO read
     */
    readById(id: Long): TagDto;
}

/**
 * Service for processing text enumerations
 */
export interface TextEnumerationScriptingService {

    /**
     * Activates a text enumeration
     * 
     * @param {Long} id - ID of the text enumeration to activate
     * @return {TextEnumGet} The activated text enumeration
     */
    activate(id: Long): TextEnumGet;

    /**
     * Creates a text enumeration
     * 
     * @param {TextEnumCreate} toCreate - The text enumeration to create
     * @return {TextEnumGet} The created text enumeration
     */
    create(toCreate: TextEnumCreate): TextEnumGet;

    /**
     * Deactivates a text enumeration
     * 
     * @param {Long} id - ID of the text enumeration to deactivate
     * @return {TextEnumGet} The deactivated text enumeration
     */
    deactivate(id: Long): TextEnumGet;

    /**
     * Deletes a text enumeration
     * 
     * @param {Long} id - ID of the text enumeration to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance for creating a text enumeration
     * 
     * @return {TextEnumCreate} The new DTO instance
     */
    getNewCreateDto(): TextEnumCreate;

    /**
     * Reads a list of text enumerations by their IDs
     * 
     * @param {Array<Long>} ids - IDs of the text enumerations
     * @return {Array<TextEnumGet>} The list of text enumerations read
     */
    readAllById(ids: Array<Long>): Array<TextEnumGet>;

    /**
     * Reads a text enumeration by its ID
     * 
     * @param {Long} id - ID of the text enumeration
     * @return {TextEnumGet} The text enumeration read
     */
    readById(id: Long): TextEnumGet;

    /**
     * Updates a text enumeration
     * 
     * @param {TextEnumGet} toUpdate - The text enumeration to update
     * @return {TextEnumGet} The updated text enumeration
     */
    update(toUpdate: TextEnumGet): TextEnumGet;
}

/**
 * Service for processing TextTemplates in scripts
 */
export interface TextTemplateScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {TextTemplate} The activated DTO
     */
    activate(idToActivate: Long): TextTemplate;

    /**
     * Persists a DTO
     * 
     * @param {TextTemplate} toCreate - The DTO to persist
     * @return {TextTemplate} The persisted DTO
     */
    create(toCreate: TextTemplate): TextTemplate;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {TextTemplate} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): TextTemplate;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {TextTemplate} The new DTO instance
     */
    getNewDto(): TextTemplate;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<TextTemplate>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<TextTemplate>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {TextTemplate} The DTO read
     */
    readById(id: Long): TextTemplate;

    /**
     * Persists a DTO
     * 
     * @param {TextTemplate} toStore - The DTO to persist
     * @return {TextTemplate} The persisted DTO
     */
    store(toStore: TextTemplate): TextTemplate;

    /**
     * Updates a persisted DTO
     * 
     * @param {TextTemplate} toUpdate - The DTO to update
     * @return {TextTemplate} The updated DTO
     */
    update(toUpdate: TextTemplate): TextTemplate;
}

/**
 * Reading users and user groups
 */
export interface UserAndGroupScriptingService {

    /**
     * Finds a user group by its ID
     * 
     * @param {Long} groupId - ID of a user group
     * @return {Group} The user group found
     */
    findGroupById(groupId: Long): Group;

    /**
     * Finds a user group by its label
     * 
     * @param {string} groupLabel - Label of a user group
     * @return {Group} The user group found
     */
    findGroupByLabel(groupLabel: string): Group;

    /**
     * Finds a user by its ID
     * 
     * @param {Long} userId - ID of a user
     * @return {User} The user found
     */
    findUserById(userId: Long): User;

    /**
     * Finds a user by its user name
     * 
     * @param {string} userName - User name
     * @return {User} The user found
     */
    findUserByName(userName: string): User;

    /**
     * Returns the current user
     * 
     * @return {User} The current user
     */
    getCurrentUser(): User;
}

/**
 * Service for processing variant attribute listings in scripts
 */
export interface VariantAttributeListingScriptingService {

    /**
     * Persists a DTO
     * 
     * @param {VariantAttributeListing} toCreate - The DTO to persist
     * @return {VariantAttributeListing} The persisted DTO
     */
    create(toCreate: VariantAttributeListing): VariantAttributeListing;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {VariantAttributeListing} The new DTO instance
     */
    getNewDto(): VariantAttributeListing;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<VariantAttributeListing>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<VariantAttributeListing>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {VariantAttributeListing} The DTO read
     */
    readById(id: Long): VariantAttributeListing;

    /**
     * Persists a DTO
     * 
     * @param {VariantAttributeListing} toStore - The DTO to persist
     * @return {VariantAttributeListing} The persisted DTO
     */
    store(toStore: VariantAttributeListing): VariantAttributeListing;

    /**
     * Updates a persisted DTO
     * 
     * @param {VariantAttributeListing} toUpdate - The DTO to update
     * @return {VariantAttributeListing} The updated DTO
     */
    update(toUpdate: VariantAttributeListing): VariantAttributeListing;
}

/**
 * Service for processing variant attributes in scripts
 */
export interface VariantAttributeScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {VariantAttribute} The activated DTO
     */
    activate(idToActivate: Long): VariantAttribute;

    /**
     * Persists a DTO
     * 
     * @param {VariantAttribute} toCreate - The DTO to persist
     * @return {VariantAttribute} The persisted DTO
     */
    create(toCreate: VariantAttribute): VariantAttribute;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {VariantAttribute} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): VariantAttribute;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {VariantAttribute} The new DTO instance
     */
    getNewDto(): VariantAttribute;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<VariantAttribute>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<VariantAttribute>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {VariantAttribute} The DTO read
     */
    readById(id: Long): VariantAttribute;

    /**
     * Persists a DTO
     * 
     * @param {VariantAttribute} toStore - The DTO to persist
     * @return {VariantAttribute} The persisted DTO
     */
    store(toStore: VariantAttribute): VariantAttribute;

    /**
     * Updates a persisted DTO
     * 
     * @param {VariantAttribute} toUpdate - The DTO to update
     * @return {VariantAttribute} The updated DTO
     */
    update(toUpdate: VariantAttribute): VariantAttribute;
}

/**
 * Service for processing variant schemas in scripts
 */
export interface VariantSchemaScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {VariantSchema} The activated DTO
     */
    activate(idToActivate: Long): VariantSchema;

    /**
     * Persists a DTO
     * 
     * @param {VariantSchema} toCreate - The DTO to persist
     * @return {VariantSchema} The persisted DTO
     */
    create(toCreate: VariantSchema): VariantSchema;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {VariantSchema} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): VariantSchema;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {VariantSchema} The new DTO instance
     */
    getNewDto(): VariantSchema;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<VariantSchema>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<VariantSchema>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {VariantSchema} The DTO read
     */
    readById(id: Long): VariantSchema;

    /**
     * Persists a DTO
     * 
     * @param {VariantSchema} toStore - The DTO to persist
     * @return {VariantSchema} The persisted DTO
     */
    store(toStore: VariantSchema): VariantSchema;

    /**
     * Updates a persisted DTO
     * 
     * @param {VariantSchema} toUpdate - The DTO to update
     * @return {VariantSchema} The updated DTO
     */
    update(toUpdate: VariantSchema): VariantSchema;
}

/**
 * Service for processing variant attribute value listings in scripts
 */
export interface VariantValueListingScriptingService {

    /**
     * Persists a DTO
     * 
     * @param {VariantValueListing} toCreate - The DTO to persist
     * @return {VariantValueListing} The persisted DTO
     */
    create(toCreate: VariantValueListing): VariantValueListing;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Creates a new DTO instance
     * 
     * @return {VariantValueListing} The new DTO instance
     */
    getNewDto(): VariantValueListing;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<VariantValueListing>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<VariantValueListing>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {VariantValueListing} The DTO read
     */
    readById(id: Long): VariantValueListing;

    /**
     * Persists a DTO
     * 
     * @param {VariantValueListing} toStore - The DTO to persist
     * @return {VariantValueListing} The persisted DTO
     */
    store(toStore: VariantValueListing): VariantValueListing;

    /**
     * Updates a persisted DTO
     * 
     * @param {VariantValueListing} toUpdate - The DTO to update
     * @return {VariantValueListing} The updated DTO
     */
    update(toUpdate: VariantValueListing): VariantValueListing;
}

/**
 * Service for processing variant values in scripts
 */
export interface VariantValueScriptingService {

    /**
     * Activates a DTO
     * 
     * @param {Long} idToActivate - ID of the DTO to activate
     * @return {VariantValue} The activated DTO
     */
    activate(idToActivate: Long): VariantValue;

    /**
     * Creates a variant value for an attribute
     * 
     * @param {Long} attributeId - ID of the attribute
     * @param {VariantValue} value - The variant value to create
     * @return {VariantValue} The created variant value
     */
    createValue(attributeId: Long, value: VariantValue): VariantValue;

    /**
     * Creates multiple variant values for an attribute
     * 
     * @param {Long} attributeId - ID of the attribute
     * @param {Array<VariantValue>} values - The variant values to create
     * @return {Array<VariantValue>} The created variant values
     */
    createValues(attributeId: Long, values: Array<VariantValue>): Array<VariantValue>;

    /**
     * Deactivates a DTO
     * 
     * @param {Long} idToDeactivate - ID of the DTO to deactivate
     * @return {VariantValue} The deactivated DTO
     */
    deactivate(idToDeactivate: Long): VariantValue;

    /**
     * Deletes an entity
     * 
     * @param {Long} id - ID of the entity to delete
     */
    deleteById(id: Long): void | null;

    /**
     * Returns all variant values of an attribute
     * 
     * @param {Long} attributeId - ID of the attribute
     * @return {Array<VariantValue>} List of variant values
     */
    findAllByAttributeId(attributeId: Long): Array<VariantValue>;

    /**
     * Reads a list of DTOs
     * 
     * @param {Array<Long>} ids - IDs of the DTOs to read
     * @return {Array<VariantValue>} The list of DTOs read
     */
    readAllById(ids: Array<Long>): Array<VariantValue>;

    /**
     * Reads a DTO
     * 
     * @param {Long} id - ID of the DTO to read
     * @return {VariantValue} The DTO read
     */
    readById(id: Long): VariantValue;

    /**
     * Updates a persisted DTO
     * 
     * @param {VariantValue} toUpdate - The DTO to update
     * @return {VariantValue} The updated DTO
     */
    update(toUpdate: VariantValue): VariantValue;
}

/**
 * Service to execute vql queries
 */
export interface VqlScriptingService {

    /**
     * Executes a VQL query with parameters
     * 
     * @param {string} vql - The VQL query to execute
     * @param {number} limit - Maximum number of result records
     * @return {Array<Map<string,object>>} The result of the VQL query
     */
    query(vql: string, limit: number): Array<Map<string,object>>;

    /**
     * Executes a VQL query with parameters
     * 
     * @param {string} vql - The VQL query to execute
     * @param {number} limit - Maximum number of result records
     * @param {Map<string, Array<object>>} variablesWithValues - Variables with values for executing the VQL query
     * @return {Array<Map<string,object>>} The result of the VQL query
     */
    query(vql: string, limit: number, variablesWithValues: Map<string, Array<object>>): Array<Map<string,object>>;

    /**
     * Executes a VQL query with parameters
     * 
     * @param {string} vql - The VQL query to execute
     * @return {Array<Map<string,object>>} The result of the VQL query
     */
    queryAll(vql: string): Array<Map<string,object>>;

    /**
     * Executes a VQL query with parameters
     * 
     * @param {string} vql - The VQL query to execute
     * @param {Map<string, Array<object>>} variablesWithValues - Variables with values for executing the VQL query
     * @return {Array<Map<string,object>>} The result of the VQL query
     */
    queryAll(vql: string, variablesWithValues: Map<string, Array<object>>): Array<Map<string,object>>;
}

/**
 * Creates DTOs for use in the script
 */
export interface dtoFactory {

    /**
     * Creates a new instance of Account
     * 
     * @return {Account} New instance of Account
     */
    createAccount(): Account;

    /**
     * Creates a new instance of AccountAddress
     * 
     * @return {AccountAddress} New instance of AccountAddress
     */
    createAccountAddress(): AccountAddress;

    /**
     * Creates a new instance of AccountBankdetail
     * 
     * @return {AccountBankdetail} New instance of AccountBankdetail
     */
    createAccountBankdetail(): AccountBankdetail;

    /**
     * Creates a new instance of AccountLoanValue
     * 
     * @return {AccountLoanValue} New instance of AccountLoanValue
     */
    createAccountLoanValue(): AccountLoanValue;

    /**
     * Creates a new instance of AccountManufacturer
     * 
     * @return {AccountManufacturer} New instance of AccountManufacturer
     */
    createAccountManufacturer(): AccountManufacturer;

    /**
     * Creates a new instance of AccountManufacturerDescription
     * 
     * @return {AccountManufacturerDescription} New instance of AccountManufacturerDescription
     */
    createAccountManufacturerDescription(): AccountManufacturerDescription;

    /**
     * Creates a new instance of AccountPerson
     * 
     * @return {AccountPerson} New instance of AccountPerson
     */
    createAccountPerson(): AccountPerson;

    /**
     * Creates a new instance of AccountRelation
     * 
     * @return {AccountRelation} New instance of AccountRelation
     */
    createAccountRelation(): AccountRelation;

    /**
     * Creates a new instance of AdditionalParameter
     * 
     * @return {AdditionalParameter} New instance of AdditionalParameter
     */
    createAdditionalParameter(): AdditionalParameter;

    /**
     * Creates a new instance of ApiCreatableReference
     * 
     * @return {ApiCreatableReference} New instance of ApiCreatableReference
     */
    createApiCreatableReference(): ApiCreatableReference;

    /**
     * Creates a new instance of ApiObjectReference
     * 
     * @return {ApiObjectReference} New instance of ApiObjectReference
     */
    createApiObjectReference(): ApiObjectReference;

    /**
     * Creates a new instance of Article
     * 
     * @return {Article} New instance of Article
     */
    createArticle(): Article;

    /**
     * Creates a new instance of ArticleAssetInformation
     * 
     * @return {ArticleAssetInformation} New instance of ArticleAssetInformation
     */
    createArticleAssetInformation(): ArticleAssetInformation;

    /**
     * Creates a new instance of ArticleAvailabilityDetermination
     * 
     * @return {ArticleAvailabilityDetermination} New instance of ArticleAvailabilityDetermination
     */
    createArticleAvailabilityDetermination(): ArticleAvailabilityDetermination;

    /**
     * Creates a new instance of ArticleIdentifier
     * 
     * @return {ArticleIdentifier} New instance of ArticleIdentifier
     */
    createArticleIdentifier(): ArticleIdentifier;

    /**
     * Creates a new instance of ArticleListing
     * 
     * @return {ArticleListing} New instance of ArticleListing
     */
    createArticleListing(): ArticleListing;

    /**
     * Creates a new instance of ArticleListing$WithDefaults_List_ArticleIdentifier
     * 
     * @return {ArticleListing$WithDefaults_List_ArticleIdentifier} New instance of ArticleListing$WithDefaults_List_ArticleIdentifier
     */
    createArticleListing$WithDefaults_List_ArticleIdentifier(): ArticleListing$WithDefaults_List_ArticleIdentifier;

    /**
     * Creates a new instance of ArticleListing$WithDefaults_String
     * 
     * @return {ArticleListing$WithDefaults_String} New instance of ArticleListing$WithDefaults_String
     */
    createArticleListing$WithDefaults_String(): ArticleListing$WithDefaults_String;

    /**
     * Creates a new instance of ArticlePrintLabelSettings
     * 
     * @return {ArticlePrintLabelSettings} New instance of ArticlePrintLabelSettings
     */
    createArticlePrintLabelSettings(): ArticlePrintLabelSettings;

    /**
     * Creates a new instance of ArticleSerialNumber
     * 
     * @return {ArticleSerialNumber} New instance of ArticleSerialNumber
     */
    createArticleSerialNumber(): ArticleSerialNumber;

    /**
     * Creates a new instance of AssemblyComponentReturnLine
     * 
     * @return {AssemblyComponentReturnLine} New instance of AssemblyComponentReturnLine
     */
    createAssemblyComponentReturnLine(): AssemblyComponentReturnLine;

    /**
     * Creates a new instance of AssetType
     * 
     * @return {AssetType} New instance of AssetType
     */
    createAssetType(): AssetType;

    /**
     * Creates a new instance of BulkTransferRequestApi
     * 
     * @return {BulkTransferRequestApi} New instance of BulkTransferRequestApi
     */
    createBulkTransferRequestApi(): BulkTransferRequestApi;

    /**
     * Creates a new instance of BulkTransferResult
     * 
     * @return {BulkTransferResult} New instance of BulkTransferResult
     */
    createBulkTransferResult(): BulkTransferResult;

    /**
     * Creates a new instance of BundleUnitTypeRatio
     * 
     * @return {BundleUnitTypeRatio} New instance of BundleUnitTypeRatio
     */
    createBundleUnitTypeRatio(): BundleUnitTypeRatio;

    /**
     * Creates a new instance of Contact
     * 
     * @return {Contact} New instance of Contact
     */
    createContact(): Contact;

    /**
     * Creates a new instance of CountryReference
     * 
     * @return {CountryReference} New instance of CountryReference
     */
    createCountryReference(): CountryReference;

    /**
     * Creates a new instance of CreateNewDocumentRequest
     * 
     * @return {CreateNewDocumentRequest} New instance of CreateNewDocumentRequest
     */
    createCreateNewDocumentRequest(): CreateNewDocumentRequest;

    /**
     * Creates a new instance of CrmActivity
     * 
     * @return {CrmActivity} New instance of CrmActivity
     */
    createCrmActivity(): CrmActivity;

    /**
     * Creates a new instance of CrmActivityOffHours
     * 
     * @return {CrmActivityOffHours} New instance of CrmActivityOffHours
     */
    createCrmActivityOffHours(): CrmActivityOffHours;

    /**
     * Creates a new instance of CrmActivityType
     * 
     * @return {CrmActivityType} New instance of CrmActivityType
     */
    createCrmActivityType(): CrmActivityType;

    /**
     * Creates a new instance of CrmChecklistItem
     * 
     * @return {CrmChecklistItem} New instance of CrmChecklistItem
     */
    createCrmChecklistItem(): CrmChecklistItem;

    /**
     * Creates a new instance of CrmDeal
     * 
     * @return {CrmDeal} New instance of CrmDeal
     */
    createCrmDeal(): CrmDeal;

    /**
     * Creates a new instance of CrmObjectRef
     * 
     * @return {CrmObjectRef} New instance of CrmObjectRef
     */
    createCrmObjectRef(): CrmObjectRef;

    /**
     * Creates a new instance of CrmParticipant
     * 
     * @return {CrmParticipant} New instance of CrmParticipant
     */
    createCrmParticipant(): CrmParticipant;

    /**
     * Creates a new instance of CrmProject
     * 
     * @return {CrmProject} New instance of CrmProject
     */
    createCrmProject(): CrmProject;

    /**
     * Creates a new instance of CrmReference
     * 
     * @return {CrmReference} New instance of CrmReference
     */
    createCrmReference(): CrmReference;

    /**
     * Creates a new instance of CrmReminder
     * 
     * @return {CrmReminder} New instance of CrmReminder
     */
    createCrmReminder(): CrmReminder;

    /**
     * Creates a new instance of CrmState
     * 
     * @return {CrmState} New instance of CrmState
     */
    createCrmState(): CrmState;

    /**
     * Creates a new instance of CrmSubType
     * 
     * @return {CrmSubType} New instance of CrmSubType
     */
    createCrmSubType(): CrmSubType;

    /**
     * Creates a new instance of CrmTask
     * 
     * @return {CrmTask} New instance of CrmTask
     */
    createCrmTask(): CrmTask;

    /**
     * Creates a new instance of CrmTaskForm
     * 
     * @return {CrmTaskForm} New instance of CrmTaskForm
     */
    createCrmTaskForm(): CrmTaskForm;

    /**
     * Creates a new instance of CrmTaskLine
     * 
     * @return {CrmTaskLine} New instance of CrmTaskLine
     */
    createCrmTaskLine(): CrmTaskLine;

    /**
     * Creates a new instance of CrmTaskParticipant
     * 
     * @return {CrmTaskParticipant} New instance of CrmTaskParticipant
     */
    createCrmTaskParticipant(): CrmTaskParticipant;

    /**
     * Creates a new instance of CrmTaskPriceModifier
     * 
     * @return {CrmTaskPriceModifier} New instance of CrmTaskPriceModifier
     */
    createCrmTaskPriceModifier(): CrmTaskPriceModifier;

    /**
     * Creates a new instance of CurrencyReference
     * 
     * @return {CurrencyReference} New instance of CurrencyReference
     */
    createCurrencyReference(): CurrencyReference;

    /**
     * Creates a new instance of ArticleListing$CustomFieldWithDefaults
     * 
     * @return {ArticleListing$CustomFieldWithDefaults} New instance of ArticleListing$CustomFieldWithDefaults
     */
    createCustomFieldWithDefaults(): ArticleListing$CustomFieldWithDefaults;

    /**
     * Creates a new instance of Customer
     * 
     * @return {Customer} New instance of Customer
     */
    createCustomer(): Customer;

    /**
     * Creates a new instance of DangerousGoodInformation
     * 
     * @return {DangerousGoodInformation} New instance of DangerousGoodInformation
     */
    createDangerousGoodInformation(): DangerousGoodInformation;

    /**
     * Creates a new instance of PicklistTemplate$DateRange
     * 
     * @return {PicklistTemplate$DateRange} New instance of PicklistTemplate$DateRange
     */
    createDateRange(): PicklistTemplate$DateRange;

    /**
     * Creates a new instance of DisassemblyRequest
     * 
     * @return {DisassemblyRequest} New instance of DisassemblyRequest
     */
    createDisassemblyRequest(): DisassemblyRequest;

    /**
     * Creates a new instance of Document
     * 
     * @return {Document} New instance of Document
     */
    createDocument(): Document;

    /**
     * Creates a new instance of DocumentAdditionalInfo
     * 
     * @return {DocumentAdditionalInfo} New instance of DocumentAdditionalInfo
     */
    createDocumentAdditionalInfo(): DocumentAdditionalInfo;

    /**
     * Creates a new instance of DocumentAddress
     * 
     * @return {DocumentAddress} New instance of DocumentAddress
     */
    createDocumentAddress(): DocumentAddress;

    /**
     * Creates a new instance of DocumentContractDetail
     * 
     * @return {DocumentContractDetail} New instance of DocumentContractDetail
     */
    createDocumentContractDetail(): DocumentContractDetail;

    /**
     * Creates a new instance of DocumentFabricationDetail
     * 
     * @return {DocumentFabricationDetail} New instance of DocumentFabricationDetail
     */
    createDocumentFabricationDetail(): DocumentFabricationDetail;

    /**
     * Creates a new instance of DocumentFinanceBooking
     * 
     * @return {DocumentFinanceBooking} New instance of DocumentFinanceBooking
     */
    createDocumentFinanceBooking(): DocumentFinanceBooking;

    /**
     * Creates a new instance of DocumentLine
     * 
     * @return {DocumentLine} New instance of DocumentLine
     */
    createDocumentLine(): DocumentLine;

    /**
     * Creates a new instance of DocumentLineBooking
     * 
     * @return {DocumentLineBooking} New instance of DocumentLineBooking
     */
    createDocumentLineBooking(): DocumentLineBooking;

    /**
     * Creates a new instance of DocumentLineCommission
     * 
     * @return {DocumentLineCommission} New instance of DocumentLineCommission
     */
    createDocumentLineCommission(): DocumentLineCommission;

    /**
     * Creates a new instance of DocumentLineComponent
     * 
     * @return {DocumentLineComponent} New instance of DocumentLineComponent
     */
    createDocumentLineComponent(): DocumentLineComponent;

    /**
     * Creates a new instance of DocumentLineComponentFabricationDetail
     * 
     * @return {DocumentLineComponentFabricationDetail} New instance of DocumentLineComponentFabricationDetail
     */
    createDocumentLineComponentFabricationDetail(): DocumentLineComponentFabricationDetail;

    /**
     * Creates a new instance of DocumentLineCostDistribution
     * 
     * @return {DocumentLineCostDistribution} New instance of DocumentLineCostDistribution
     */
    createDocumentLineCostDistribution(): DocumentLineCostDistribution;

    /**
     * Creates a new instance of DocumentLineFabricationBookedComponent
     * 
     * @return {DocumentLineFabricationBookedComponent} New instance of DocumentLineFabricationBookedComponent
     */
    createDocumentLineFabricationBookedComponent(): DocumentLineFabricationBookedComponent;

    /**
     * Creates a new instance of DocumentLineFabricationComponent
     * 
     * @return {DocumentLineFabricationComponent} New instance of DocumentLineFabricationComponent
     */
    createDocumentLineFabricationComponent(): DocumentLineFabricationComponent;

    /**
     * Creates a new instance of DocumentLineFabricationDetail
     * 
     * @return {DocumentLineFabricationDetail} New instance of DocumentLineFabricationDetail
     */
    createDocumentLineFabricationDetail(): DocumentLineFabricationDetail;

    /**
     * Creates a new instance of DocumentLineFabricationDetailSerialNumber
     * 
     * @return {DocumentLineFabricationDetailSerialNumber} New instance of DocumentLineFabricationDetailSerialNumber
     */
    createDocumentLineFabricationDetailSerialNumber(): DocumentLineFabricationDetailSerialNumber;

    /**
     * Creates a new instance of DocumentLinePatchRequest
     * 
     * @return {DocumentLinePatchRequest} New instance of DocumentLinePatchRequest
     */
    createDocumentLinePatchRequest(): DocumentLinePatchRequest;

    /**
     * Creates a new instance of DocumentLinePosDetail
     * 
     * @return {DocumentLinePosDetail} New instance of DocumentLinePosDetail
     */
    createDocumentLinePosDetail(): DocumentLinePosDetail;

    /**
     * Creates a new instance of DocumentLineRef
     * 
     * @return {DocumentLineRef} New instance of DocumentLineRef
     */
    createDocumentLineRef(): DocumentLineRef;

    /**
     * Creates a new instance of DocumentLineReturnDetail
     * 
     * @return {DocumentLineReturnDetail} New instance of DocumentLineReturnDetail
     */
    createDocumentLineReturnDetail(): DocumentLineReturnDetail;

    /**
     * Creates a new instance of DocumentPatchRequest
     * 
     * @return {DocumentPatchRequest} New instance of DocumentPatchRequest
     */
    createDocumentPatchRequest(): DocumentPatchRequest;

    /**
     * Creates a new instance of DocumentPosDetail
     * 
     * @return {DocumentPosDetail} New instance of DocumentPosDetail
     */
    createDocumentPosDetail(): DocumentPosDetail;

    /**
     * Creates a new instance of DocumentPosPayment
     * 
     * @return {DocumentPosPayment} New instance of DocumentPosPayment
     */
    createDocumentPosPayment(): DocumentPosPayment;

    /**
     * Creates a new instance of DocumentPriceModifier
     * 
     * @return {DocumentPriceModifier} New instance of DocumentPriceModifier
     */
    createDocumentPriceModifier(): DocumentPriceModifier;

    /**
     * Creates a new instance of DocumentRef
     * 
     * @return {DocumentRef} New instance of DocumentRef
     */
    createDocumentRef(): DocumentRef;

    /**
     * Creates a new instance of DocumentShippingCost
     * 
     * @return {DocumentShippingCost} New instance of DocumentShippingCost
     */
    createDocumentShippingCost(): DocumentShippingCost;

    /**
     * Creates a new instance of DocumentTax
     * 
     * @return {DocumentTax} New instance of DocumentTax
     */
    createDocumentTax(): DocumentTax;

    /**
     * Creates a new instance of DocumentText
     * 
     * @return {DocumentText} New instance of DocumentText
     */
    createDocumentText(): DocumentText;

    /**
     * Creates a new instance of DocumentTransferToStateRequest
     * 
     * @return {DocumentTransferToStateRequest} New instance of DocumentTransferToStateRequest
     */
    createDocumentTransferToStateRequest(): DocumentTransferToStateRequest;

    /**
     * Creates a new instance of DocumentTransferToTypeRequest
     * 
     * @return {DocumentTransferToTypeRequest} New instance of DocumentTransferToTypeRequest
     */
    createDocumentTransferToTypeRequest(): DocumentTransferToTypeRequest;

    /**
     * Creates a new instance of DocumentType
     * 
     * @return {DocumentType} New instance of DocumentType
     */
    createDocumentType(): DocumentType;

    /**
     * Creates a new instance of DocumentTypeFollowUp
     * 
     * @return {DocumentTypeFollowUp} New instance of DocumentTypeFollowUp
     */
    createDocumentTypeFollowUp(): DocumentTypeFollowUp;

    /**
     * Creates a new instance of DocumentTypeLabel
     * 
     * @return {DocumentTypeLabel} New instance of DocumentTypeLabel
     */
    createDocumentTypeLabel(): DocumentTypeLabel;

    /**
     * Creates a new instance of DocumentTypeState
     * 
     * @return {DocumentTypeState} New instance of DocumentTypeState
     */
    createDocumentTypeState(): DocumentTypeState;

    /**
     * Creates a new instance of DummySerialNumberStockTransferApi
     * 
     * @return {DummySerialNumberStockTransferApi} New instance of DummySerialNumberStockTransferApi
     */
    createDummySerialNumberStockTransferApi(): DummySerialNumberStockTransferApi;

    /**
     * Creates a new instance of ExternalDocumentShippingCost
     * 
     * @return {ExternalDocumentShippingCost} New instance of ExternalDocumentShippingCost
     */
    createExternalDocumentShippingCost(): ExternalDocumentShippingCost;

    /**
     * Creates a new instance of ExternalDocumentWithTaxesLine
     * 
     * @return {ExternalDocumentWithTaxesLine} New instance of ExternalDocumentWithTaxesLine
     */
    createExternalDocumentWithTaxesLine(): ExternalDocumentWithTaxesLine;

    /**
     * Creates a new instance of ExternalDocumentWithTaxesRequest
     * 
     * @return {ExternalDocumentWithTaxesRequest} New instance of ExternalDocumentWithTaxesRequest
     */
    createExternalDocumentWithTaxesRequest(): ExternalDocumentWithTaxesRequest;

    /**
     * Creates a new instance of FabricationComponentForProduction
     * 
     * @return {FabricationComponentForProduction} New instance of FabricationComponentForProduction
     */
    createFabricationComponentForProduction(): FabricationComponentForProduction;

    /**
     * Creates a new instance of FabricationDefectiveRequest
     * 
     * @return {FabricationDefectiveRequest} New instance of FabricationDefectiveRequest
     */
    createFabricationDefectiveRequest(): FabricationDefectiveRequest;

    /**
     * Creates a new instance of FabricationProduceRequest
     * 
     * @return {FabricationProduceRequest} New instance of FabricationProduceRequest
     */
    createFabricationProduceRequest(): FabricationProduceRequest;

    /**
     * Creates a new instance of FabricationRemainingComponent
     * 
     * @return {FabricationRemainingComponent} New instance of FabricationRemainingComponent
     */
    createFabricationRemainingComponent(): FabricationRemainingComponent;

    /**
     * Creates a new instance of FabricationRevertRequest
     * 
     * @return {FabricationRevertRequest} New instance of FabricationRevertRequest
     */
    createFabricationRevertRequest(): FabricationRevertRequest;

    /**
     * Creates a new instance of FabricationSerialNumber
     * 
     * @return {FabricationSerialNumber} New instance of FabricationSerialNumber
     */
    createFabricationSerialNumber(): FabricationSerialNumber;

    /**
     * Creates a new instance of Group
     * 
     * @return {Group} New instance of Group
     */
    createGroup(): Group;

    /**
     * Creates a new instance of DocumentAdditionalInfo$IncomingGoodsTarget
     * 
     * @return {DocumentAdditionalInfo$IncomingGoodsTarget} New instance of DocumentAdditionalInfo$IncomingGoodsTarget
     */
    createIncomingGoodsTarget(): DocumentAdditionalInfo$IncomingGoodsTarget;

    /**
     * Creates a new instance of DocumentAdditionalInfo$IncomingGoodsTargetOfLine
     * 
     * @return {DocumentAdditionalInfo$IncomingGoodsTargetOfLine} New instance of DocumentAdditionalInfo$IncomingGoodsTargetOfLine
     */
    createIncomingGoodsTargetOfLine(): DocumentAdditionalInfo$IncomingGoodsTargetOfLine;

    /**
     * Creates a new instance of LocalizedTextTemplateContent
     * 
     * @return {LocalizedTextTemplateContent} New instance of LocalizedTextTemplateContent
     */
    createLocalizedTextTemplateContent(): LocalizedTextTemplateContent;

    /**
     * Creates a new instance of Article$Metric
     * 
     * @return {Article$Metric} New instance of Article$Metric
     */
    createMetric(): Article$Metric;

    /**
     * Creates a new instance of PicklistTemplate$OrderSelectionOptions
     * 
     * @return {PicklistTemplate$OrderSelectionOptions} New instance of PicklistTemplate$OrderSelectionOptions
     */
    createOrderSelectionOptions(): PicklistTemplate$OrderSelectionOptions;

    /**
     * Creates a new instance of PaymentTermRef
     * 
     * @return {PaymentTermRef} New instance of PaymentTermRef
     */
    createPaymentTermRef(): PaymentTermRef;

    /**
     * Creates a new instance of PickTrolley
     * 
     * @return {PickTrolley} New instance of PickTrolley
     */
    createPickTrolley(): PickTrolley;

    /**
     * Creates a new instance of PickTrolleyBox
     * 
     * @return {PickTrolleyBox} New instance of PickTrolleyBox
     */
    createPickTrolleyBox(): PickTrolleyBox;

    /**
     * Creates a new instance of Picklist
     * 
     * @return {Picklist} New instance of Picklist
     */
    createPicklist(): Picklist;

    /**
     * Creates a new instance of PicklistTemplate$PicklistCreationOptions
     * 
     * @return {PicklistTemplate$PicklistCreationOptions} New instance of PicklistTemplate$PicklistCreationOptions
     */
    createPicklistCreationOptions(): PicklistTemplate$PicklistCreationOptions;

    /**
     * Creates a new instance of PicklistLine
     * 
     * @return {PicklistLine} New instance of PicklistLine
     */
    createPicklistLine(): PicklistLine;

    /**
     * Creates a new instance of PicklistLineBooking
     * 
     * @return {PicklistLineBooking} New instance of PicklistLineBooking
     */
    createPicklistLineBooking(): PicklistLineBooking;

    /**
     * Creates a new instance of PicklistLineComponent
     * 
     * @return {PicklistLineComponent} New instance of PicklistLineComponent
     */
    createPicklistLineComponent(): PicklistLineComponent;

    /**
     * Creates a new instance of PicklistTemplate$PicklistProcessingOptions
     * 
     * @return {PicklistTemplate$PicklistProcessingOptions} New instance of PicklistTemplate$PicklistProcessingOptions
     */
    createPicklistProcessingOptions(): PicklistTemplate$PicklistProcessingOptions;

    /**
     * Creates a new instance of PicklistTemplate$PicklistScript
     * 
     * @return {PicklistTemplate$PicklistScript} New instance of PicklistTemplate$PicklistScript
     */
    createPicklistScript(): PicklistTemplate$PicklistScript;

    /**
     * Creates a new instance of PicklistTemplate
     * 
     * @return {PicklistTemplate} New instance of PicklistTemplate
     */
    createPicklistTemplate(): PicklistTemplate;

    /**
     * Creates a new instance of PriceSelectionCriteria
     * 
     * @return {PriceSelectionCriteria} New instance of PriceSelectionCriteria
     */
    createPriceSelectionCriteria(): PriceSelectionCriteria;

    /**
     * Creates a new instance of DocumentAdditionalInfo$PrintedTranslatedField
     * 
     * @return {DocumentAdditionalInfo$PrintedTranslatedField} New instance of DocumentAdditionalInfo$PrintedTranslatedField
     */
    createPrintedTranslatedField(): DocumentAdditionalInfo$PrintedTranslatedField;

    /**
     * Creates a new instance of ProductArticleRef
     * 
     * @return {ProductArticleRef} New instance of ProductArticleRef
     */
    createProductArticleRef(): ProductArticleRef;

    /**
     * Creates a new instance of RecommendedRetailPrice
     * 
     * @return {RecommendedRetailPrice} New instance of RecommendedRetailPrice
     */
    createRecommendedRetailPrice(): RecommendedRetailPrice;

    /**
     * Creates a new instance of RequestDocument
     * 
     * @return {RequestDocument} New instance of RequestDocument
     */
    createRequestDocument(): RequestDocument;

    /**
     * Creates a new instance of RequestDocumentLine
     * 
     * @return {RequestDocumentLine} New instance of RequestDocumentLine
     */
    createRequestDocumentLine(): RequestDocumentLine;

    /**
     * Creates a new instance of RequestDocumentLineBooking
     * 
     * @return {RequestDocumentLineBooking} New instance of RequestDocumentLineBooking
     */
    createRequestDocumentLineBooking(): RequestDocumentLineBooking;

    /**
     * Creates a new instance of RequestDocumentLineCommission
     * 
     * @return {RequestDocumentLineCommission} New instance of RequestDocumentLineCommission
     */
    createRequestDocumentLineCommission(): RequestDocumentLineCommission;

    /**
     * Creates a new instance of RequestDocumentLineFabricationDetail
     * 
     * @return {RequestDocumentLineFabricationDetail} New instance of RequestDocumentLineFabricationDetail
     */
    createRequestDocumentLineFabricationDetail(): RequestDocumentLineFabricationDetail;

    /**
     * Creates a new instance of RequestDocumentLineShippingCostDetail
     * 
     * @return {RequestDocumentLineShippingCostDetail} New instance of RequestDocumentLineShippingCostDetail
     */
    createRequestDocumentLineShippingCostDetail(): RequestDocumentLineShippingCostDetail;

    /**
     * Creates a new instance of RequestDocumentPriceModifier
     * 
     * @return {RequestDocumentPriceModifier} New instance of RequestDocumentPriceModifier
     */
    createRequestDocumentPriceModifier(): RequestDocumentPriceModifier;

    /**
     * Creates a new instance of RequestDocumentText
     * 
     * @return {RequestDocumentText} New instance of RequestDocumentText
     */
    createRequestDocumentText(): RequestDocumentText;

    /**
     * Creates a new instance of RevenueCalculation
     * 
     * @return {RevenueCalculation} New instance of RevenueCalculation
     */
    createRevenueCalculation(): RevenueCalculation;

    /**
     * Creates a new instance of SalesAgent
     * 
     * @return {SalesAgent} New instance of SalesAgent
     */
    createSalesAgent(): SalesAgent;

    /**
     * Creates a new instance of ScenarioActualValue
     * 
     * @return {ScenarioActualValue} New instance of ScenarioActualValue
     */
    createScenarioActualValue(): ScenarioActualValue;

    /**
     * Creates a new instance of ScenarioDimension
     * 
     * @return {ScenarioDimension} New instance of ScenarioDimension
     */
    createScenarioDimension(): ScenarioDimension;

    /**
     * Creates a new instance of ScenarioDimensionValue
     * 
     * @return {ScenarioDimensionValue} New instance of ScenarioDimensionValue
     */
    createScenarioDimensionValue(): ScenarioDimensionValue;

    /**
     * Creates a new instance of ScriptingReferenceable
     * 
     * @return {ScriptingReferenceable} New instance of ScriptingReferenceable
     */
    createScriptingReferenceable(): ScriptingReferenceable;

    /**
     * Creates a new instance of DocumentAdditionalInfo$SellerIdentifiers
     * 
     * @return {DocumentAdditionalInfo$SellerIdentifiers} New instance of DocumentAdditionalInfo$SellerIdentifiers
     */
    createSellerIdentifiers(): DocumentAdditionalInfo$SellerIdentifiers;

    /**
     * Creates a new instance of SequencerConfiguration
     * 
     * @return {SequencerConfiguration} New instance of SequencerConfiguration
     */
    createSequencerConfiguration(): SequencerConfiguration;

    /**
     * Creates a new instance of SequencerConfigurationDetail
     * 
     * @return {SequencerConfigurationDetail} New instance of SequencerConfigurationDetail
     */
    createSequencerConfigurationDetail(): SequencerConfigurationDetail;

    /**
     * Creates a new instance of SerialNumberWithQuantityApi
     * 
     * @return {SerialNumberWithQuantityApi} New instance of SerialNumberWithQuantityApi
     */
    createSerialNumberWithQuantityApi(): SerialNumberWithQuantityApi;

    /**
     * Creates a new instance of ShelfDocument
     * 
     * @return {ShelfDocument} New instance of ShelfDocument
     */
    createShelfDocument(): ShelfDocument;

    /**
     * Creates a new instance of ShelfDocumentAttribution
     * 
     * @return {ShelfDocumentAttribution} New instance of ShelfDocumentAttribution
     */
    createShelfDocumentAttribution(): ShelfDocumentAttribution;

    /**
     * Creates a new instance of ShelfDocumentType
     * 
     * @return {ShelfDocumentType} New instance of ShelfDocumentType
     */
    createShelfDocumentType(): ShelfDocumentType;

    /**
     * Creates a new instance of ShelfFile
     * 
     * @return {ShelfFile} New instance of ShelfFile
     */
    createShelfFile(): ShelfFile;

    /**
     * Creates a new instance of ShelfFileMetaData
     * 
     * @return {ShelfFileMetaData} New instance of ShelfFileMetaData
     */
    createShelfFileMetaData(): ShelfFileMetaData;

    /**
     * Creates a new instance of ShelfShare
     * 
     * @return {ShelfShare} New instance of ShelfShare
     */
    createShelfShare(): ShelfShare;

    /**
     * Creates a new instance of ShelfTranslatableText
     * 
     * @return {ShelfTranslatableText} New instance of ShelfTranslatableText
     */
    createShelfTranslatableText(): ShelfTranslatableText;

    /**
     * Creates a new instance of Stock
     * 
     * @return {Stock} New instance of Stock
     */
    createStock(): Stock;

    /**
     * Creates a new instance of StockMovementManualApi
     * 
     * @return {StockMovementManualApi} New instance of StockMovementManualApi
     */
    createStockMovementManualApi(): StockMovementManualApi;

    /**
     * Creates a new instance of StockTransferApi
     * 
     * @return {StockTransferApi} New instance of StockTransferApi
     */
    createStockTransferApi(): StockTransferApi;

    /**
     * Creates a new instance of StockTransferResult
     * 
     * @return {StockTransferResult} New instance of StockTransferResult
     */
    createStockTransferResult(): StockTransferResult;

    /**
     * Creates a new instance of StorageBinRef
     * 
     * @return {StorageBinRef} New instance of StorageBinRef
     */
    createStorageBinRef(): StorageBinRef;

    /**
     * Creates a new instance of SubFileInfo
     * 
     * @return {SubFileInfo} New instance of SubFileInfo
     */
    createSubFileInfo(): SubFileInfo;

    /**
     * Creates a new instance of Supplier
     * 
     * @return {Supplier} New instance of Supplier
     */
    createSupplier(): Supplier;

    /**
     * Creates a new instance of TagDto
     * 
     * @return {TagDto} New instance of TagDto
     */
    createTagDto(): TagDto;

    /**
     * Creates a new instance of TaskOutputFilterData
     * 
     * @return {TaskOutputFilterData} New instance of TaskOutputFilterData
     */
    createTaskOutputFilterData(): TaskOutputFilterData;

    /**
     * Creates a new instance of TaxIdForeignCountry
     * 
     * @return {TaxIdForeignCountry} New instance of TaxIdForeignCountry
     */
    createTaxIdForeignCountry(): TaxIdForeignCountry;

    /**
     * Creates a new instance of TssSignature
     * 
     * @return {TssSignature} New instance of TssSignature
     */
    createTssSignature(): TssSignature;

    /**
     * Creates a new instance of UnitTypeReference
     * 
     * @return {UnitTypeReference} New instance of UnitTypeReference
     */
    createUnitTypeReference(): UnitTypeReference;

    /**
     * Creates a new instance of UpdateDocumentRequest
     * 
     * @return {UpdateDocumentRequest} New instance of UpdateDocumentRequest
     */
    createUpdateDocumentRequest(): UpdateDocumentRequest;

    /**
     * Creates a new instance of User
     * 
     * @return {User} New instance of User
     */
    createUser(): User;

    /**
     * Creates a new instance of VariantDescription
     * 
     * @return {VariantDescription} New instance of VariantDescription
     */
    createVariantDescription(): VariantDescription;

    /**
     * Creates a new instance of VariantValueReference
     * 
     * @return {VariantValueReference} New instance of VariantValueReference
     */
    createVariantValueReference(): VariantValueReference;
}

