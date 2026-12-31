# Services

## AccountListingScriptingService
### Description
Service for processing account listings in scripts

### Methods

_**create**_

Persists a DTO

_Return type:_ [AccountListing](types.md#accountlisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[AccountListing](types.md#accountlisting)|toCreate|The DTO to persist|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [AccountListing](types.md#accountlisting)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[AccountListing](types.md#accountlisting)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [AccountListing](types.md#accountlisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [AccountListing](types.md#accountlisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[AccountListing](types.md#accountlisting)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [AccountListing](types.md#accountlisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[AccountListing](types.md#accountlisting)|toUpdate|The DTO to update|Yes|



## AccountScriptingService
### Description
Service for processing accounts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [Account](types.md#account)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**create**_

Persists a DTO

_Return type:_ [Account](types.md#account)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Account](types.md#account)|toCreate|The DTO to persist|Yes|


_**createAddress**_

Creates an address

_Return type:_ [AccountAddress](types.md#accountaddress)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[AccountAddress](types.md#accountaddress)|address|The address to create|Yes|


_**createBankdetail**_

Creates a bank detail

_Return type:_ [AccountBankdetail](types.md#accountbankdetail)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of the account|Yes|
|[AccountBankdetail](types.md#accountbankdetail)|bankdetail|The bank detail to create|Yes|


_**createNewDtoByTemplate**_

Creates a DTO from a template

_Return type:_ [Account](types.md#account)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|templateName|Name of a template|Yes|


_**createNewDtoByTemplateId**_

Creates a DTO from a template

_Return type:_ [Account](types.md#account)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|templateId|ID of a template|Yes|


_**createPerson**_

Creates a contact person

_Return type:_ [AccountPerson](types.md#accountperson)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[AccountPerson](types.md#accountperson)|person|The contact person to create|Yes|


_**createRelation**_

Creates an address relation

_Return type:_ [AccountRelation](types.md#accountrelation)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[AccountRelation](types.md#accountrelation)|relation|The address relation to create|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [Account](types.md#account)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteAddress**_

Deletes an address

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[Long](types.md#long)|addressId|ID of an address|Yes|


_**deleteBankdetail**_

Deletes a bank detail

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of the account|Yes|
|[Long](types.md#long)|bankdetailId|ID of the bank detail|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**deletePerson**_

Deletes a contact person

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[Long](types.md#long)|personId|ID of a contact person|Yes|


_**deleteRelation**_

Deletes an address relation

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[Long](types.md#long)|relationId|ID of an address relation|Yes|


_**getAddress**_

Reads an address

_Return type:_ [AccountAddress](types.md#accountaddress)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[Long](types.md#long)|addressId|ID of an address|Yes|


_**getAddresses**_

Returns the addresses of an account (sorted)

_Return type:_ Array<[AccountAddress](types.md#accountaddress)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|


_**getBankdetail**_

Reads a bank detail

_Return type:_ [AccountBankdetail](types.md#accountbankdetail)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of the account|Yes|
|[Long](types.md#long)|bankdetailId|ID of a bank detail|Yes|


_**getBankdetails**_

Returns the bank details of an account

_Return type:_ Array<[AccountBankdetail](types.md#accountbankdetail)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of the account|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [Account](types.md#account)

_**getPerson**_

Reads a contact person

_Return type:_ [AccountPerson](types.md#accountperson)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[Long](types.md#long)|personId|ID of a contact person|Yes|


_**getPersons**_

Returns the contact persons of an account (sorted)

_Return type:_ Array<[AccountPerson](types.md#accountperson)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|


_**getRelation**_

Reads an address relation

_Return type:_ [AccountRelation](types.md#accountrelation)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[Long](types.md#long)|relationId|ID of an address relation|Yes|


_**getRelations**_

Returns the address relations of an account

_Return type:_ Array<[AccountRelation](types.md#accountrelation)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|


_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[Account](types.md#account)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [Account](types.md#account)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**sendNotification**_

Sends a notification based on the account

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId||No|
|[ScriptOutputRequest](types.md#scriptoutputrequest)|outputRequest||No|


_**store**_

Persists a DTO

_Return type:_ [Account](types.md#account)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Account](types.md#account)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [Account](types.md#account)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Account](types.md#account)|toUpdate|The DTO to update|Yes|


_**updateAddress**_

Updates an address

_Return type:_ [AccountAddress](types.md#accountaddress)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[AccountAddress](types.md#accountaddress)|address|The address to update|Yes|


_**updateBankdetail**_

Updates a bank detail

_Return type:_ [AccountBankdetail](types.md#accountbankdetail)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[AccountBankdetail](types.md#accountbankdetail)|bankdetail|The bank detail to update|Yes|


_**updatePerson**_

Updates a contact person

_Return type:_ [AccountPerson](types.md#accountperson)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[AccountPerson](types.md#accountperson)|person|The contact person to update|Yes|


_**updateRelation**_

Updates an address relation

_Return type:_ [AccountRelation](types.md#accountrelation)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|
|[AccountRelation](types.md#accountrelation)|relation|The address relation to update|Yes|



## ArticleCustomerScriptingService
### Description
Service for processing article-customer relations in scripts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [ArticleCustomer](types.md#articlecustomer)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**create**_

Persists a DTO

_Return type:_ [ArticleCustomer](types.md#articlecustomer)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ArticleCustomer](types.md#articlecustomer)|toCreate|The DTO to persist|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [ArticleCustomer](types.md#articlecustomer)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [ArticleCustomer](types.md#articlecustomer)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[ArticleCustomer](types.md#articlecustomer)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [ArticleCustomer](types.md#articlecustomer)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [ArticleCustomer](types.md#articlecustomer)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ArticleCustomer](types.md#articlecustomer)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [ArticleCustomer](types.md#articlecustomer)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ArticleCustomer](types.md#articlecustomer)|toUpdate|The DTO to update|Yes|



## ArticleListingScriptingService
### Description
Service for processing article listings in scripts

### Methods

_**create**_

Creates a listing

_Return type:_ [ArticleListing](types.md#articlelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|[ArticleListing](types.md#articlelisting)|articleListing|Listing to be created|Yes|
|_string_|languageCode|Language to be used|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new ArticleListing instance

_Return type:_ [ArticleListing](types.md#articlelisting)

_**readAllByArticleId**_

Reads all listings of an article

_Return type:_ Array<[ArticleListing](types.md#articlelisting)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|


_**readAllByArticleId**_

Reads all listings of an article with texts in the language languageCode

_Return type:_ Array<[ArticleListing](types.md#articlelisting)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|_string_|languageCode|Language to be used|Yes|


_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[ArticleListing](types.md#articlelisting)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [ArticleListing](types.md#articlelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**readById**_

Reads an article listing with texts in the language languageCode

_Return type:_ [ArticleListing](types.md#articlelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|listingId|ID of the listing to be read|Yes|
|_string_|languageCode|Language to be used|Yes|


_**update**_

Updates a listing

_Return type:_ [ArticleListing](types.md#articlelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|listingId|ID of the listing|Yes|
|[ArticleListing](types.md#articlelisting)|articleListing|Listing to be updated|Yes|
|_string_|languageCode|Language to be used|Yes|



## ArticleScriptingService
### Description
Service for processing articles in scripts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**addLabelToPrintBatch**_

Adds information for printing labels of an article to a label print batch

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|batchIdentifier|ID of the label print batch|Yes|
|[Long](types.md#long)|articleId|ID of the article to be printed|Yes|


_**addLabelToPrintBatch**_

Adds information for printing labels of an article to a label print batch

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|batchIdentifier|ID of the label print batch|Yes|
|[Long](types.md#long)|articleId|ID of the article to be printed|Yes|
|_number_|labelCount|Number of labels to be printed|Yes|


_**addLabelToPrintBatch**_

Adds information for printing labels of an article to a label print batch

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|batchIdentifier|ID of the label print batch|Yes|
|[Long](types.md#long)|articleId|ID of the article to be printed|Yes|
|[Long](types.md#long)|articleSerialNumberId|ID of the serial number to be printed|No|
|_number_|labelCount|Number of labels to be printed|Yes|


_**create**_

Persists an article. The texts are saved in the language of the own address.

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Article](types.md#article)|toCreate|The article to be persisted|Yes|


_**create**_

Persists an article. The texts are saved in the language {@code languageCode}.

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Article](types.md#article)|toCreate|The article to be persisted|Yes|
|_string_|languageCode|The language to use|Yes|


_**create**_

Persists a main article and the associated bundle articles.
The texts are saved in the language of the own address.


_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Article](types.md#article)|toCreate|The article to be persisted|Yes|
|[Long](types.md#long)|bundleSchemaId|ID of the bundle schema to be used as a template|Yes|
|_boolean_|useSameNumberForAllArticles|Use the same article number for all bundle articles?|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteById**_

Deletes an article

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article to be deleted|Yes|


_**deleteListingById**_

Deletes a listing of an article

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article whose listing is to be deleted|Yes|
|[Long](types.md#long)|listingId|ID of the listing to be deleted|Yes|


_**executeLabelPrintBatch**_

Executes a label print batch

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|batchIdentifier|ID of the label print batch|Yes|


_**executeLabelPrintBatch**_

Executes a label print batch

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|batchIdentifier|ID of the label print batch|Yes|
|_string_|reportGroupIdentifier|Name of a label report group|No|


_**findByNumber**_

Reads an article by its article number with texts in the language of the own address

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|articleNumber|An article number|Yes|


_**findByNumber**_

Reads an article by its article number with texts in the language languageCode

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|articleNumber|An article number|Yes|
|_string_|languageCode|Language to be used|Yes|


_**getArticlePurchaseDiscounts**_

Returns the purchase discounts of an article

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of an article|Yes|


_**getArticlePurchasePrices**_

Returns the purchase prices of an article

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of an article|Yes|


_**getArticleSalesDiscounts**_

Returns the sales discounts of an article

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of an article|Yes|


_**getArticleSalesPrices**_

Returns the sales prices of an article

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of an article|Yes|


_**getNewDto**_

Creates a new Article instance

_Return type:_ [Article](types.md#article)

_**newLabelPrintBatchIdentifier**_

Generates the ID for a new label print batch

_Return type:_ _string_

_**readById**_

Reads an article with texts in the language of the own address

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the article to be read|Yes|


_**readById**_

Reads an article with texts in the language specified by languageCode

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the article to be read|Yes|
|_string_|languageCode|Language to be used|Yes|


_**readByNumber**_

Reads an article by its article number with texts in the language of the own address

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|articleNumber|An article number|Yes|


_**readByNumber**_

Reads an article by its article number with texts in the language languageCode

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|articleNumber|An article number|Yes|
|_string_|languageCode|Language to be used|Yes|


_**store**_

Persists an article. The texts are saved in the language of the own address.

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Article](types.md#article)|toStore|The article to be persisted|Yes|


_**store**_

Persists an article. The texts are saved in the language {@code languageCode}.

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Article](types.md#article)|toStore|The article to be persisted|Yes|
|_string_|languageCode|The language to use|Yes|


_**update**_

Updates an article. The texts are saved in the language of the own address.

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Article](types.md#article)|toUpdate|The article to be persisted|Yes|


_**update**_

Updates an article. The texts are saved in the language {@code languageCode}.

_Return type:_ [Article](types.md#article)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Article](types.md#article)|toUpdate|The article to be persisted|Yes|
|_string_|languageCode|The language to use|Yes|



## ArticleStorageScriptingService
### Description
Service for processing article-storage relations in scripts

### Methods

_**create**_

Persists a DTO

_Return type:_ [ArticleStorage](types.md#articlestorage)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ArticleStorage](types.md#articlestorage)|toCreate|The DTO to persist|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [ArticleStorage](types.md#articlestorage)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[ArticleStorage](types.md#articlestorage)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [ArticleStorage](types.md#articlestorage)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [ArticleStorage](types.md#articlestorage)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ArticleStorage](types.md#articlestorage)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [ArticleStorage](types.md#articlestorage)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ArticleStorage](types.md#articlestorage)|toUpdate|The DTO to update|Yes|



## ArticleSupplierScriptingService
### Description
Service for processing article-supplier relations in scripts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [ArticleSupplier](types.md#articlesupplier)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**create**_

Persists a DTO

_Return type:_ [ArticleSupplier](types.md#articlesupplier)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ArticleSupplier](types.md#articlesupplier)|toCreate|The DTO to persist|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [ArticleSupplier](types.md#articlesupplier)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [ArticleSupplier](types.md#articlesupplier)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[ArticleSupplier](types.md#articlesupplier)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [ArticleSupplier](types.md#articlesupplier)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [ArticleSupplier](types.md#articlesupplier)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ArticleSupplier](types.md#articlesupplier)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [ArticleSupplier](types.md#articlesupplier)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ArticleSupplier](types.md#articlesupplier)|toUpdate|The DTO to update|Yes|



## AssetScriptingService
### Description
Service for processing assets in scripts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [Asset](types.md#asset)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**create**_

Persists a DTO

_Return type:_ [Asset](types.md#asset)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Asset](types.md#asset)|toCreate|The DTO to persist|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [Asset](types.md#asset)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [Asset](types.md#asset)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[Asset](types.md#asset)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [Asset](types.md#asset)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [Asset](types.md#asset)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Asset](types.md#asset)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [Asset](types.md#asset)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Asset](types.md#asset)|toUpdate|The DTO to update|Yes|



## AssetTypeScriptingService
### Description
Service for processing asset types in scripts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [AssetType](types.md#assettype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**create**_

Persists a DTO

_Return type:_ [AssetType](types.md#assettype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[AssetType](types.md#assettype)|toCreate|The DTO to persist|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [AssetType](types.md#assettype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [AssetType](types.md#assettype)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[AssetType](types.md#assettype)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [AssetType](types.md#assettype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [AssetType](types.md#assettype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[AssetType](types.md#assettype)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [AssetType](types.md#assettype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[AssetType](types.md#assettype)|toUpdate|The DTO to update|Yes|



## BundleSchemaScriptingService
### Description
Service for processing article-bundle relations in scripts

### Methods

_**create**_

Persists a DTO

_Return type:_ [BundleSchema](types.md#bundleschema)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[BundleSchema](types.md#bundleschema)|toCreate|The DTO to persist|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getArticleBundleConversionInfo**_

Returns the information for splitting and merging an article into its directly adjacent bundles

_Return type:_ [ArticleBundleConversionInfo](types.md#articlebundleconversioninfo)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|An article ID|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [BundleSchema](types.md#bundleschema)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[BundleSchema](types.md#bundleschema)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [BundleSchema](types.md#bundleschema)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [BundleSchema](types.md#bundleschema)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[BundleSchema](types.md#bundleschema)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [BundleSchema](types.md#bundleschema)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[BundleSchema](types.md#bundleschema)|toUpdate|The DTO to update|Yes|



## CommissionAssignmentScriptingService
### Description
Service for processing commission assignments

### Methods

_**create**_

Persists a DTO

_Return type:_ [CommissionAssignment](types.md#commissionassignment)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CommissionAssignment](types.md#commissionassignment)|toCreate|The DTO to persist|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**findAllByAccountId**_

Returns the commission assignments of an account

_Return type:_ Array<[CommissionAssignment](types.md#commissionassignment)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of an account|Yes|


_**findAllBySalesAgentId**_

Returns the commission assignments of a sales agent

_Return type:_ Array<[CommissionAssignment](types.md#commissionassignment)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|salesAgentId|ID of a sales agent account|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [CommissionAssignment](types.md#commissionassignment)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[CommissionAssignment](types.md#commissionassignment)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [CommissionAssignment](types.md#commissionassignment)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [CommissionAssignment](types.md#commissionassignment)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CommissionAssignment](types.md#commissionassignment)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [CommissionAssignment](types.md#commissionassignment)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CommissionAssignment](types.md#commissionassignment)|toUpdate|The DTO to update|Yes|



## CrmActivityScriptingService
### Description
Service for processing CRM activities

### Methods

_**create**_

Persists a DTO

_Return type:_ [CrmActivity](types.md#crmactivity)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmActivity](types.md#crmactivity)|toCreate|The DTO to persist|Yes|


_**createCrmObjectRef**_

Creates a new instance of CrmObjectRef

_Return type:_ [CrmObjectRef](types.md#crmobjectref)

_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**findTypeById**_

Finds an activity type by its ID

_Return type:_ [CrmActivityType](types.md#crmactivitytype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|typeId|ID of an activity type|Yes|


_**findTypeByLabel**_

Finds an activity type by its label

_Return type:_ [CrmActivityType](types.md#crmactivitytype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|typeLabel|Label of an activity type|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [CrmActivity](types.md#crmactivity)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[CrmActivity](types.md#crmactivity)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [CrmActivity](types.md#crmactivity)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [CrmActivity](types.md#crmactivity)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmActivity](types.md#crmactivity)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [CrmActivity](types.md#crmactivity)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmActivity](types.md#crmactivity)|toUpdate|The DTO to update|Yes|



## CrmDealScriptingService
### Description
Service for processing deals

### Methods

_**create**_

Persists a DTO

_Return type:_ [CrmDeal](types.md#crmdeal)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmDeal](types.md#crmdeal)|toCreate|The DTO to persist|Yes|


_**createCrmObjectRef**_

Creates a new instance of CrmObjectRef

_Return type:_ [CrmObjectRef](types.md#crmobjectref)

_**createNewDtoByTemplate**_

Creates a DTO from a template

_Return type:_ [CrmDeal](types.md#crmdeal)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|templateName|Name of a template|Yes|


_**createNewDtoByTemplateId**_

Creates a DTO from a template

_Return type:_ [CrmDeal](types.md#crmdeal)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|templateId|ID of a template|Yes|


_**dealWon**_

Marks a deal as won. The deal is closed with a positive outcome.

_Return type:_ [CrmDeal](types.md#crmdeal)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|dealId|ID of a deal|Yes|
|[Long](types.md#long)|positiveClosingReasonId|ID of a positive deal closing reason|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**findFinalState**_

Finds the final state

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|typeId|ID of a CRM type|Yes|


_**findPriorityById**_

Finds a CRM priority by its ID

_Return type:_ [CrmPriority](types.md#crmpriority)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|priorityId|ID of the requested priority|Yes|


_**findPriorityByLabel**_

Finds a CRM priority by its label

_Return type:_ [CrmPriority](types.md#crmpriority)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|priorityLabel|Label of the requested priority|Yes|


_**findPriorityByType**_

Finds a CRM priority by its priority type

_Return type:_ [CrmPriority](types.md#crmpriority)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ECrmPriorityType](types.md#ecrmprioritytype)|priorityType|Type of the requested priority|Yes|


_**findStartState**_

Finds the start state

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|typeId|ID of a CRM type|Yes|


_**findStateById**_

Finds a CRM state by its ID

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|stateId|ID of the requested state|Yes|


_**findStateByLabel**_

Finds a CRM state by its label

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|stateLabel|Label of the requested state|Yes|
|[Long](types.md#long)|typeId|ID of the CRM subtype|Yes|


_**findTopicById**_

Finds a deal topic by its ID

_Return type:_ [CrmDealTopic](types.md#crmdealtopic)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|topicId|ID of the requested deal topic|Yes|


_**findTopicByLabel**_

Finds a deal topic by its label

_Return type:_ [CrmDealTopic](types.md#crmdealtopic)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|label|Label of the requested deal topic|Yes|


_**findTypeById**_

Finds a CRM type by its ID

_Return type:_ [CrmSubType](types.md#crmsubtype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|typeId|ID of the requested type|Yes|


_**findTypeByLabel**_

Finds a CRM type by its label

_Return type:_ [CrmSubType](types.md#crmsubtype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|typeLabel|Label of the requested type|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [CrmDeal](types.md#crmdeal)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[CrmDeal](types.md#crmdeal)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [CrmDeal](types.md#crmdeal)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**sendNotification**_

Creates an output using the notification module for deals

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|dealId|ID of a deal|Yes|
|[ScriptOutputRequest](types.md#scriptoutputrequest)|outputRequest|The output request|Yes|
|[DealNotificationEventConfig](types.md#dealnotificationeventconfig)|eventConfig|Reason for the notification|Yes|


_**store**_

Persists a DTO

_Return type:_ [CrmDeal](types.md#crmdeal)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmDeal](types.md#crmdeal)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [CrmDeal](types.md#crmdeal)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmDeal](types.md#crmdeal)|toUpdate|The DTO to update|Yes|



## CrmDocumentRefScriptingService
### Description
Management of CRM document references

### Methods

_**addDocumentRef**_

Creates a CRM document reference with reference type NONE

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|crmId|ID of a CRM object|Yes|
|[ECrmType](types.md#ecrmtype)|crmType|Type of a CRM object|Yes|
|[Long](types.md#long)|documentId|ID of a document|Yes|


_**addDocumentRef**_

Creates a CRM document reference

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|crmId|ID of a CRM object|Yes|
|[ECrmType](types.md#ecrmtype)|crmType|Type of a CRM object|Yes|
|[Long](types.md#long)|documentId|ID of a document|Yes|
|[ECrmSpecialDocumentRefType](types.md#ecrmspecialdocumentreftype)|specialRefType|Reference type|Yes|


_**readAllByDocumentId**_

Returns the CRM document references of a document

_Return type:_ [CrmTypedDocumentRefList](types.md#crmtypeddocumentreflist)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of a document|Yes|



## CrmProjectScriptingService
### Description
Service for processing projects

### Methods

_**create**_

Persists a DTO

_Return type:_ [CrmProject](types.md#crmproject)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmProject](types.md#crmproject)|toCreate|The DTO to persist|Yes|


_**createCrmObjectRef**_

Creates a new instance of CrmObjectRef

_Return type:_ [CrmObjectRef](types.md#crmobjectref)

_**createNewDtoByTemplate**_

Creates a DTO from a template

_Return type:_ [CrmProject](types.md#crmproject)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|templateName|Name of a template|Yes|


_**createNewDtoByTemplateId**_

Creates a DTO from a template

_Return type:_ [CrmProject](types.md#crmproject)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|templateId|ID of a template|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**findFinalState**_

Finds the final state

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|typeId|ID of a CRM type|Yes|


_**findPriorityById**_

Finds a CRM priority by its ID

_Return type:_ [CrmPriority](types.md#crmpriority)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|priorityId|ID of the requested priority|Yes|


_**findPriorityByLabel**_

Finds a CRM priority by its label

_Return type:_ [CrmPriority](types.md#crmpriority)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|priorityLabel|Label of the requested priority|Yes|


_**findPriorityByType**_

Finds a CRM priority by its priority type

_Return type:_ [CrmPriority](types.md#crmpriority)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ECrmPriorityType](types.md#ecrmprioritytype)|priorityType|Type of the requested priority|Yes|


_**findStartState**_

Finds the start state

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|typeId|ID of a CRM type|Yes|


_**findStateById**_

Finds a CRM state by its ID

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|stateId|ID of the requested state|Yes|


_**findStateByLabel**_

Finds a CRM state by its label

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|stateLabel|Label of the requested state|Yes|
|[Long](types.md#long)|typeId|ID of the CRM subtype|Yes|


_**findTypeById**_

Finds a CRM type by its ID

_Return type:_ [CrmSubType](types.md#crmsubtype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|typeId|ID of the requested type|Yes|


_**findTypeByLabel**_

Finds a CRM type by its label

_Return type:_ [CrmSubType](types.md#crmsubtype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|typeLabel|Label of the requested type|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [CrmProject](types.md#crmproject)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[CrmProject](types.md#crmproject)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [CrmProject](types.md#crmproject)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [CrmProject](types.md#crmproject)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmProject](types.md#crmproject)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [CrmProject](types.md#crmproject)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmProject](types.md#crmproject)|toUpdate|The DTO to update|Yes|



## CrmTaskScriptingService
### Description
Service for processing CRM tasks

### Methods

_**calculateServiceTime**_

Calculates the total service time in seconds in the given documents

_Return type:_ _number_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[CrmTypedDocumentRef](types.md#crmtypeddocumentref)>|documentRefs|References to consider|Yes|
|[ECrmSpecialDocumentRefType](types.md#ecrmspecialdocumentreftype)|documentRefType|The reference type to consider|Yes|


_**create**_

Persists a DTO

_Return type:_ [CrmTask](types.md#crmtask)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmTask](types.md#crmtask)|toCreate|The DTO to persist|Yes|


_**createCrmObjectRef**_

Creates a new instance of CrmObjectRef

_Return type:_ [CrmObjectRef](types.md#crmobjectref)

_**createNewDtoByTemplate**_

Creates a DTO from a template

_Return type:_ [CrmTask](types.md#crmtask)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|templateName|Name of a template|Yes|


_**createNewDtoByTemplateId**_

Creates a DTO from a template

_Return type:_ [CrmTask](types.md#crmtask)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|templateId|ID of a template|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**findFinalState**_

Finds the final state

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|typeId|ID of a CRM type|Yes|


_**findPriorityById**_

Finds a CRM priority by its ID

_Return type:_ [CrmPriority](types.md#crmpriority)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|priorityId|ID of the requested priority|Yes|


_**findPriorityByLabel**_

Finds a CRM priority by its label

_Return type:_ [CrmPriority](types.md#crmpriority)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|priorityLabel|Label of the requested priority|Yes|


_**findPriorityByType**_

Finds a CRM priority by its priority type

_Return type:_ [CrmPriority](types.md#crmpriority)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ECrmPriorityType](types.md#ecrmprioritytype)|priorityType|Type of the requested priority|Yes|


_**findReadyToBillState**_

Finds the "ready to bill" state

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|typeId|ID of a CRM task type|Yes|


_**findStartState**_

Finds the start state

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|typeId|ID of a CRM type|Yes|


_**findStateById**_

Finds a CRM state by its ID

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|stateId|ID of the requested state|Yes|


_**findStateByLabel**_

Finds a CRM state by its label

_Return type:_ [CrmState](types.md#crmstate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|stateLabel|Label of the requested state|Yes|
|[Long](types.md#long)|typeId|ID of the CRM subtype|Yes|


_**findTypeById**_

Finds a CRM type by its ID

_Return type:_ [CrmSubType](types.md#crmsubtype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|typeId|ID of the requested type|Yes|


_**findTypeByLabel**_

Finds a CRM type by its label

_Return type:_ [CrmSubType](types.md#crmsubtype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|typeLabel|Label of the requested type|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [CrmTask](types.md#crmtask)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[CrmTask](types.md#crmtask)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [CrmTask](types.md#crmtask)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [CrmTask](types.md#crmtask)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmTask](types.md#crmtask)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [CrmTask](types.md#crmtask)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CrmTask](types.md#crmtask)|toUpdate|The DTO to update|Yes|



## DeliveryMethodScriptingService
### Description
Management of delivery methods

### Methods

_**findByLabel**_

Finds a delivery method by a label

_Return type:_ [DeliveryMethod](types.md#deliverymethod)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|label|Label of a delivery method|Yes|


_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[DeliveryMethod](types.md#deliverymethod)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [DeliveryMethod](types.md#deliverymethod)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|



## DeliveryTermScriptingService
### Description
Management of delivery terms

### Methods

_**findByLabel**_

Finds a delivery term by a label

_Return type:_ [DeliveryTerm](types.md#deliveryterm)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|label|Label of a delivery term|Yes|


_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[DeliveryTerm](types.md#deliveryterm)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [DeliveryTerm](types.md#deliveryterm)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|



## DocumentScriptingService
### Description
Service to process documents

### Methods

_**addDocumentProtocol**_

Creates a manual entry in the document log

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document for which the entry is to be created|Yes|
|_string_|protocolMessage|Text of the entry|Yes|


_**cancel**_

Cancels editing a document (transition EDIT -> SAVED)

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document|Yes|


_**cancel**_

Cancels editing a document (transition EDIT -> SAVED)

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document|Yes|
|Array<[AdditionalParameter](types.md#additionalparameter)>|additionalParameters|Additional parameters|Yes|


_**cancel**_

Cancels editing a document (transition EDIT -> SAVED)

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document|Yes|
|Array<[AdditionalParameter](types.md#additionalparameter)>|additionalParameters|Additional parameters|Yes|
|[RequestDocument](types.md#requestdocument)|requestDocument|Additional details of the document for the transition|Yes|


_**changeDeliveryStatus**_

Changes the delivery approval of an order

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|The identifier of the document|Yes|
|_boolean_|approved|Whether the document should be approved for delivery|Yes|


_**copy**_

Copies a document into the given target document type

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to copy|Yes|
|_string_|targetDocumentTypeLabel|Target document type of the copy|Yes|


_**copy**_

Copies a document into the given target document type

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to copy|Yes|
|_string_|targetDocumentType|Target document type of the copy|Yes|
|Array<[AdditionalParameter](types.md#additionalparameter)>|additionalParameters|Additional parameters|Yes|


_**copy**_

Copies a document into the given target document type

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to copy|Yes|
|_string_|targetDocumentType|Target document type of the copy|Yes|
|Array<[AdditionalParameter](types.md#additionalparameter)>|additionalParameters|Additional parameters|Yes|
|[RequestDocument](types.md#requestdocument)|requestDocument|Additional details of the copy; the target document type is set in it|Yes|


_**create**_

Creates a new document

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[CreateNewDocumentRequest](types.md#createnewdocumentrequest)|request|Details of the new document|Yes|


_**createExternalDocument**_

Creates an externally created document. The document stays in EDIT mode until saveAndFreeze is called.

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ExternalDocumentWithTaxesRequest](types.md#externaldocumentwithtaxesrequest)|request|Details of the externally created document|Yes|


_**dissolve**_

Dissolves a document

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to dissolve|Yes|


_**dissolve**_

Dissolves a document

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to dissolve|Yes|
|Array<[AdditionalParameter](types.md#additionalparameter)>|additionalParameters|Additional parameters|Yes|


_**dissolve**_

Dissolves a document

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to dissolve|Yes|
|Array<[AdditionalParameter](types.md#additionalparameter)>|additionalParameters|Additional parameters|Yes|
|[RequestDocument](types.md#requestdocument)|requestDocument|Additional details of the document for the transition|Yes|


_**edit**_

Starts editing a document (transition SAVED -> EDIT)

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document|Yes|


_**edit**_

Starts editing a document (transition SAVED -> EDIT)

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document|Yes|
|Array<[AdditionalParameter](types.md#additionalparameter)>|additionalParameters|Additional parameters|Yes|


_**edit**_

Starts editing a document (transition SAVED -> EDIT)

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document|Yes|
|Array<[AdditionalParameter](types.md#additionalparameter)>|additionalParameters|Additional parameters|Yes|
|[RequestDocument](types.md#requestdocument)|requestDocument|Additional details of the document for the transition|Yes|


_**getAdditionalParameter**_

Creates an AdditionalParameter object

_Return type:_ [AdditionalParameter](types.md#additionalparameter)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|key|Key of the parameter|Yes|
|_object_|value|Value of the parameter|No|


_**getAdditionalParameterList**_

Creates a list for collecting AdditionalParameter objects

_Return type:_ Array<[AdditionalParameter](types.md#additionalparameter)>

_**getDocumentLinePatchRequest**_

Creates a request object to patch a line of a document

_Return type:_ [DocumentLinePatchRequest](types.md#documentlinepatchrequest)

_**getDocumentPatchRequest**_

Creates a request object to patch a document

_Return type:_ [DocumentPatchRequest](types.md#documentpatchrequest)

_**getDocumentTransferToStateRequest**_

Creates a request object for moving a document to another state

_Return type:_ [DocumentTransferToStateRequest](types.md#documenttransfertostaterequest)

_**getDocumentTransferToTypeRequest**_

Creates a request object for transferring (or copying) a document into another document

_Return type:_ [DocumentTransferToTypeRequest](types.md#documenttransfertotyperequest)

_**getNewDocumentLine**_

Creates a new document line object to be inserted into a document

_Return type:_ [DocumentLine](types.md#documentline)

_**getNewDocumentLineBooking**_

Creates a new document line booking object to be inserted into a document

_Return type:_ [DocumentLineBooking](types.md#documentlinebooking)

_**getNewDocumentPriceModifier**_

Creates a new document discount/surcharge object to be inserted into a document or a document line

_Return type:_ [DocumentPriceModifier](types.md#documentpricemodifier)

_**getNewDocumentRequest**_

Creates a request object for creating a new document

_Return type:_ [CreateNewDocumentRequest](types.md#createnewdocumentrequest)

_**getUpdateDocumentRequest**_

Creates a request object for updating a document

_Return type:_ [UpdateDocumentRequest](types.md#updatedocumentrequest)

_**patchCustomFields**_

Partially updates the custom fields of a document. Affects only the given groups and fields, all other custom fields stay unchanged. Custom fields may also be changed for documents not in EDIT mode.

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document|Yes|
|[JsonNode](types.md#jsonnode)|custom|Custom fields to change as JSON object|Yes|


_**patchDocument**_

Partially updates a document. Only the fields given in the patch are changed, all other fields stay unchanged. Documents in EDIT mode accept all writable fields, other documents only the fields that may be changed after saving.

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document|Yes|
|[DocumentPatchRequest](types.md#documentpatchrequest)|patchRequest|Fields of the document to change as JSON object and additional parameters|Yes|


_**patchDocumentLine**_

Partially updates a line of a document. Only the line fields given in the patch are changed, all other fields stay unchanged. Documents in EDIT mode accept all writable line fields, other documents only the line fields that may be changed after saving.

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document|Yes|
|[Long](types.md#long)|documentLineId|ID of the line of the document to change|Yes|
|[DocumentLinePatchRequest](types.md#documentlinepatchrequest)|patchRequest|Fields of the line to change as JSON object and additional parameters|Yes|


_**print**_

Prints a document

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to print|Yes|


_**readById**_

Reads a document by its ID

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of a document|Yes|


_**save**_

Saves a document (transition EDIT -> SAVED)

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to save|Yes|


_**save**_

Saves a document (transition EDIT -> SAVED)

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to save|Yes|
|Array<[AdditionalParameter](types.md#additionalparameter)>|additionalParameters|Additional parameters|Yes|


_**save**_

Saves a document (transition EDIT -> SAVED)

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to save|Yes|
|Array<[AdditionalParameter](types.md#additionalparameter)>|additionalParameters|Additional parameters|Yes|
|[RequestDocument](types.md#requestdocument)|requestDocument|Additional details of the document for the transition, e.g. the delivery approval|Yes|


_**saveAndFreeze**_

Completes an externally created document and freezes it. A document that is no longer in EDIT mode is only frozen.

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the externally created document|Yes|


_**sendViaMail**_

Sends a document via email

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to send|Yes|


_**sendViaMail**_

Sends a document via email

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document to send|Yes|
|_string_|reportGroupIdentifier||No|


_**transferToState**_

Transfers a document to another state

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[DocumentTransferToStateRequest](types.md#documenttransfertostaterequest)|request|Request for the transition to the desired target state|Yes|


_**transferToType**_

Transfers (or copies) a document into another document

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[DocumentTransferToTypeRequest](types.md#documenttransfertotyperequest)|request|Request for transferring a document|Yes|


_**update**_

Updates a document

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[UpdateDocumentRequest](types.md#updatedocumentrequest)|request|Details of the document to update|Yes|


_**updateTags**_

Sets the tags of a document. The given tags completely replace the current assignment: tags not given are removed, an empty list removes all tags. The document does not need to be in EDIT mode, its content and state stay unchanged. The change is logged in the document protocol.

_Return type:_ [Document](types.md#document)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|documentId|ID of the document|Yes|
|Array<[Long](types.md#long)>|tagIds|IDs of all tags the document shall have afterwards; an empty list removes all tags|Yes|



## DunningScriptingService
### Description
Service for processing dunning letters

### Methods

_**print**_

Prints a dunning letter

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|dunningId|ID of the dunning letter to be printed|Yes|


_**sendViaMail**_

Sends a dunning letter via email

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|dunningId|ID of the dunning letter to be sent|Yes|



## FreePrintingScriptingService
### Description
Triggers free printing for supported output modules

### Methods

_**printFreeReport**_

Triggers free printing for a supported output module

_Return type:_ _string_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|moduleKey|Key of the output module to print|Yes|
|[Long](types.md#long)|masterId|Id of the master object to print|Yes|
|[ScriptOutputRequest](types.md#scriptoutputrequest)|request|The output request|Yes|



## FreeSequencerScriptingService
### Description
Requests new numbers from number ranges

### Methods

_**getNextNumber**_

Requests the next number of the number range and increments it

_Return type:_ _string_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|freeSequencerKey|ID of a free number range|Yes|



## HttpClientScriptingService
### Description
HTTP client in scripting

### Methods

_**createHttpClient**_

Creates a new HTTP client instance without authentication

_Return type:_ [SecureHttpClient](types.md#securehttpclient)

_**createHttpClientWithBasicAuth**_

Creates a new HTTP client instance with basic auth

_Return type:_ [SecureHttpClient](types.md#securehttpclient)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|username|User name|Yes|
|_string_|password|Password|Yes|


_**createHttpClientWithBearerAuth**_

Creates a new HTTP client instance with a bearer token

_Return type:_ [SecureHttpClient](types.md#securehttpclient)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|bearerToken|Bearer Token|Yes|



## LoggingScriptingService
### Description
Logging in scripting

### Methods

_**debug**_

Logs at level DEBUG

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_object_|toLog|Message to log|No|


_**error**_

Logs at level ERROR

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_object_|toLog|Message to log|No|


_**info**_

Logs at level INFO

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_object_|toLog|Message/data to log|Yes|


_**trace**_

Logs at level TRACE

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_object_|toLog|Message/data to log|Yes|


_**warn**_

Logs at level WARN

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_object_|toLog|Message to log|No|



## OpenItemScriptingService
### Description
Service for processing open items

### Methods

_**applyPaymentDataFromAccount**_

Applies the payment term and payment method from the customer or supplier master data of the account to the open item and recalculates the due dates

_Return type:_ [OpenItem](types.md#openitem)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|openItemId|ID of an open item|Yes|



## PaymentMethodScriptingService
### Description
Management of payment methods

### Methods

_**findByLabel**_

Finds a payment method by its label

_Return type:_ [PaymentMethod](types.md#paymentmethod)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|label|Label of a payment method|Yes|


_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[PaymentMethod](types.md#paymentmethod)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [PaymentMethod](types.md#paymentmethod)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|



## PaymentTermScriptingService
### Description
Management of payment terms

### Methods

_**createPaymentTermRef**_

Returns a PaymentTermRef for a PaymentTerm

_Return type:_ [PaymentTermRef](types.md#paymenttermref)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[PaymentTerm](types.md#paymentterm)|paymentTerm|A PaymentTerm|Yes|


_**createPaymentTermRef**_

Loads a PaymentTerm by its ID and returns a PaymentTermRef

_Return type:_ [PaymentTermRef](types.md#paymenttermref)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of a PaymentTerm|Yes|


_**findByLabel**_

Finds a payment term by its label

_Return type:_ [PaymentTerm](types.md#paymentterm)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|label|Label of a payment term|Yes|


_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[PaymentTerm](types.md#paymentterm)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [PaymentTerm](types.md#paymentterm)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|



## ProductGroupScriptingService
### Description
Service for processing product groups in scripts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [ProductGroup](types.md#productgroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**create**_

Persists a DTO

_Return type:_ [ProductGroup](types.md#productgroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductGroup](types.md#productgroup)|toCreate|The DTO to persist|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [ProductGroup](types.md#productgroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [ProductGroup](types.md#productgroup)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[ProductGroup](types.md#productgroup)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [ProductGroup](types.md#productgroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**readByLabel**_

Reads a product group by its label

_Return type:_ [ProductGroup](types.md#productgroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|label|Label of a product group|Yes|


_**store**_

Persists a DTO

_Return type:_ [ProductGroup](types.md#productgroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductGroup](types.md#productgroup)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [ProductGroup](types.md#productgroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductGroup](types.md#productgroup)|toUpdate|The DTO to update|Yes|



## ProductMainGroupScriptingService
### Description
Service for processing main product groups in scripts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [ProductMainGroup](types.md#productmaingroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**create**_

Persists a DTO

_Return type:_ [ProductMainGroup](types.md#productmaingroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductMainGroup](types.md#productmaingroup)|toCreate|The DTO to persist|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [ProductMainGroup](types.md#productmaingroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [ProductMainGroup](types.md#productmaingroup)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[ProductMainGroup](types.md#productmaingroup)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [ProductMainGroup](types.md#productmaingroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**readByLabel**_

Reads a main product group by its label

_Return type:_ [ProductMainGroup](types.md#productmaingroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|label|Label of a main product group|Yes|


_**store**_

Persists a DTO

_Return type:_ [ProductMainGroup](types.md#productmaingroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductMainGroup](types.md#productmaingroup)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [ProductMainGroup](types.md#productmaingroup)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductMainGroup](types.md#productmaingroup)|toUpdate|The DTO to update|Yes|



## ProductPriceScriptingService
### Description
Service for processing product prices in scripts

### Methods

_**createPurchaseDiscount**_

Creates a new purchase price rule

_Return type:_ [ProductDiscount](types.md#productdiscount)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductDiscount](types.md#productdiscount)|productDiscount|The purchase price rule to be created|Yes|


_**createPurchasePrice**_

Creates a new purchase price

_Return type:_ [ProductPrice](types.md#productprice)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductPrice](types.md#productprice)|productPrice|The purchase price to be created|Yes|


_**createSalesDiscount**_

Creates a new sales price rule

_Return type:_ [ProductDiscount](types.md#productdiscount)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductDiscount](types.md#productdiscount)|productDiscount|The sales price rule to be created|Yes|


_**createSalesPrice**_

Creates a new sales price

_Return type:_ [ProductPrice](types.md#productprice)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductPrice](types.md#productprice)|productPrice|The sales price to be created|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to be deleted|Yes|


_**deletePriceOrDiscountById**_

Deletes a price or a price rule

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|priceOrDiscountId|ID of a price or a price rule|Yes|


_**getNewDiscountDto**_

Creates a new price rule DTO instance

_Return type:_ [ProductDiscount](types.md#productdiscount)

_**getNewDto**_

Creates a new DTO instance

_Return type:_ [ProductPrice](types.md#productprice)

_**getNewPriceDto**_

Creates a new price DTO instance

_Return type:_ [ProductPrice](types.md#productprice)

_**getPurchaseDiscounts**_

Returns all purchase price rules of an article and account

_Return type:_ Array<[ProductDiscount](types.md#productdiscount)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|[Long](types.md#long)|accountId|ID of the account|Yes|


_**getPurchaseDiscountsForCurrency**_

Returns all purchase price rules of an article, account and currency

_Return type:_ Array<[ProductDiscount](types.md#productdiscount)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|[Long](types.md#long)|accountId|ID of the account|Yes|
|[Long](types.md#long)|currencyId|ID of the currency|Yes|


_**getPurchaseDiscountsToAccount**_

Returns all purchase price rules of an account

_Return type:_ Array<[ProductDiscount](types.md#productdiscount)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of the account|Yes|


_**getPurchaseDiscountsToArticle**_

Returns all purchase price rules of an article

_Return type:_ Array<[ProductDiscount](types.md#productdiscount)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|


_**getPurchasePrices**_

Returns all purchase prices of an article and account

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|[Long](types.md#long)|accountId|ID of the account|Yes|


_**getPurchasePricesForCurrency**_

Returns all purchase prices of an article, account and currency

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|[Long](types.md#long)|accountId|ID of the account|Yes|
|[Long](types.md#long)|currencyId|ID of the currency|Yes|


_**getPurchasePricesToAccount**_

Returns all purchase prices of an account

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of the account|Yes|


_**getPurchasePricesToArticle**_

Returns all purchase prices of an article

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|


_**getSalesDiscounts**_

Returns all sales price rules of an article and account

_Return type:_ Array<[ProductDiscount](types.md#productdiscount)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|No|
|[Long](types.md#long)|accountId|ID of the account|No|


_**getSalesDiscountsForCurrency**_

Returns all sales price rules of an article, account and currency

_Return type:_ Array<[ProductDiscount](types.md#productdiscount)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|[Long](types.md#long)|accountId|ID of the account|Yes|
|[Long](types.md#long)|currencyId|ID of the currency|Yes|


_**getSalesDiscountsToAccount**_

Returns all sales price rules of an account

_Return type:_ Array<[ProductDiscount](types.md#productdiscount)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of the account|Yes|


_**getSalesDiscountsToAccountForCurrency**_

Returns all sales price rules of an account and currency

_Return type:_ Array<[ProductDiscount](types.md#productdiscount)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of the account|Yes|
|[Long](types.md#long)|currencyId|ID of the currency|Yes|


_**getSalesDiscountsToArticle**_

Returns all account-independent sales price rules of an article

_Return type:_ Array<[ProductDiscount](types.md#productdiscount)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|


_**getSalesDiscountsToArticleForCurrency**_

Returns all account-independent sales price rules of an article and currency

_Return type:_ Array<[ProductDiscount](types.md#productdiscount)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|[Long](types.md#long)|currencyId|ID of the currency|Yes|


_**getSalesPrices**_

Returns all sales prices of an article and account

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|No|
|[Long](types.md#long)|accountId|ID of the account|No|


_**getSalesPricesForCurrency**_

Returns all sales prices of an article, account and currency

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|[Long](types.md#long)|accountId|ID of the account|Yes|
|[Long](types.md#long)|currencyId|ID of the currency|Yes|


_**getSalesPricesToAccount**_

Returns all sales prices of an account

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of the account|Yes|


_**getSalesPricesToAccountForCurrency**_

Returns all sales prices of an account and currency

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|accountId|ID of the account|Yes|
|[Long](types.md#long)|currencyId|ID of the currency|Yes|


_**getSalesPricesToArticle**_

Returns all account-independent sales prices of an article

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|


_**getSalesPricesToArticleForCurrency**_

Returns all account-independent sales prices of an article and currency

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|[Long](types.md#long)|currencyId|ID of the currency|Yes|


_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[ProductPrice](types.md#productprice)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|The list of price ids to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [ProductPrice](types.md#productprice)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the price to be read|Yes|


_**readDiscountById**_

Reads a price rule

_Return type:_ [ProductDiscount](types.md#productdiscount)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|priceId|ID of a price rule|Yes|


_**readPriceById**_

Reads a price

_Return type:_ [ProductPrice](types.md#productprice)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|priceId|ID of a price|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [ProductPrice](types.md#productprice)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductPrice](types.md#productprice)|toUpdate|The entity to be updated|Yes|


_**updatePurchaseDiscount**_

Updates a purchase price rule

_Return type:_ [ProductDiscount](types.md#productdiscount)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductDiscount](types.md#productdiscount)|productDiscount|The purchase price rule to be updated|Yes|


_**updatePurchasePrice**_

Updates a purchase price

_Return type:_ [ProductPrice](types.md#productprice)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductPrice](types.md#productprice)|productPrice|The purchase price to be updated|Yes|


_**updateSalesDiscount**_

Updates a sales price rule

_Return type:_ [ProductDiscount](types.md#productdiscount)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductDiscount](types.md#productdiscount)|productDiscount|The sales price rule to be updated|Yes|


_**updateSalesPrice**_

Updates a sales price

_Return type:_ [ProductPrice](types.md#productprice)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ProductPrice](types.md#productprice)|productPrice|The sales price to be updated|Yes|



## ProductScriptingService
### Description
Service for processing products in scripts

### Methods

_**readByArticleId**_

Reads a product by an article ID

_Return type:_ [Product](types.md#product)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of an article belonging to the product|Yes|


_**readById**_

Reads a product by its ID

_Return type:_ [Product](types.md#product)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the product to be read|Yes|


_**update**_

Updates a product

_Return type:_ [Product](types.md#product)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Product](types.md#product)|toUpdate|The product to be updated|Yes|



## ScenarioScriptingService
### Description
Service for processing ScenarioActualValue

### Methods

_**createScenarioActualValue**_

Creates a ScenarioActualValue

_Return type:_ [ScenarioActualValue](types.md#scenarioactualvalue)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScenarioActualValue](types.md#scenarioactualvalue)|toCreate|The actual value to be created|Yes|


_**findScenarioActualValueById**_

Finds a ScenarioActualValue by its ID

_Return type:_ [ScenarioActualValue](types.md#scenarioactualvalue)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|actualValueId|ID of an actual value|Yes|


_**findScenarioActualValuesBySelection**_

Reads a list of ScenarioActualValue according to the selection

_Return type:_ Array<[ScenarioActualValue](types.md#scenarioactualvalue)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|referenceId|A reference ID|Yes|
|_string_|scenarioDimKey|Key of a scenario dimension (optional)|No|
|_string_|scenarioIdentifier|Identifier of a scenario (optional)|No|


_**findScenarioById**_

Finds a scenario by its ID

_Return type:_ [Scenario](types.md#scenario)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|scenarioId|ID of a scenario|Yes|


_**findScenarioByIdentifer**_

Finds a scenario by its identifier

_Return type:_ [Scenario](types.md#scenario)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|scenarioIdentifier|Identifier of a scenario|Yes|


_**findScenarioByLabel**_

Finds a scenario by its label

_Return type:_ [Scenario](types.md#scenario)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|scenarioLabel|Label of a scenario|Yes|


_**findScenarioDimensionById**_

Finds a scenario dimension by its ID

_Return type:_ [ScenarioDimension](types.md#scenariodimension)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Scenario](types.md#scenario)|scenario|A scenario to search in|Yes|
|[Long](types.md#long)|scenarioDimensionId|ID of a scenario dimension|Yes|


_**findScenarioDimensionByKey**_

Finds a scenario dimension by its key

_Return type:_ [ScenarioDimension](types.md#scenariodimension)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Scenario](types.md#scenario)|scenario|A scenario to search in|Yes|
|_string_|scenarioDimensionKey|Key of a scenario dimension|Yes|


_**findScenarioDimensionValueById**_

Finds a scenario dimension value by its ID

_Return type:_ [ScenarioDimensionValue](types.md#scenariodimensionvalue)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScenarioDimension](types.md#scenariodimension)|scenarioDimension|A scenario dimension to search in|Yes|
|[Long](types.md#long)|scenarioDimensionValueId|ID of a scenario dimension value|Yes|


_**findScenarioDimensionValueByLabel**_

Finds a scenario dimension value by its label

_Return type:_ [ScenarioDimensionValue](types.md#scenariodimensionvalue)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScenarioDimension](types.md#scenariodimension)|scenarioDimension|A scenario dimension to search in|Yes|
|_string_|scenarioDimensionValueLabel|Label of a scenario dimension value|Yes|


_**getNewActualValueDTO**_

Creates a new ScenarioActualValue DTO

_Return type:_ [ScenarioActualValue](types.md#scenarioactualvalue)

_**updateScenarioActualValue**_

Updates a ScenarioActualValue

_Return type:_ [ScenarioActualValue](types.md#scenarioactualvalue)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScenarioActualValue](types.md#scenarioactualvalue)|toUpdate|The actual value to be updated|Yes|



## ScriptOutputHelperService
### Description
Output support methods

### Methods

_**createOutputRequest**_

Creates a new output request

_Return type:_ [ScriptOutputRequest](types.md#scriptoutputrequest)


## ScriptingIOFactory
### Description
Factory for creating writers and output streams

### Methods

_**createPlainWriter**_

Creates a writer for plain text without special formatting or syntax support, using the default line break (Windows)

_Return type:_ [PlainScriptingWriter](types.md#plainscriptingwriter)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScriptingOutputStream](types.md#scriptingoutputstream)|destination|Target stream to write to|Yes|


_**createPlainWriter**_

Like createPlainWriter(ScriptingOutputStream), but with a configurable character sequence for line breaks

_Return type:_ [PlainScriptingWriter](types.md#plainscriptingwriter)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScriptingOutputStream](types.md#scriptingoutputstream)|destination|Target stream to write to|Yes|
|[ELinebreakType](types.md#elinebreaktype)|linebreakType|Character sequence for a line break|Yes|


_**createStringCollector**_

Creates a StringCollector that collects written data as a string

_Return type:_ [StringCollectorOutputStream](types.md#stringcollectoroutputstream)

_**createXmlWriter**_

Creates an XmlWriter that writes to the given stream

_Return type:_ [ScriptingXmlWriter](types.md#scriptingxmlwriter)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ScriptingOutputStream](types.md#scriptingoutputstream)|destination|Target stream to write to|Yes|
|_string_|encoding|Encoding (e.g. UTF-8)|Yes|
|_boolean_|prettyPrint|Whether to format the output for better readability|Yes|



## ScriptingServiceList
### Description
Services

### Attributes:
| Datatype | Name | Description | Read-only |
| :------- | :--- | :---------- | :-------- |
|[AccountListingScriptingService](#accountlistingscriptingservice)|accountListingService|Service for processing account listings in scripts|Yes|
|[AccountScriptingService](#accountscriptingservice)|accountService|Service for processing accounts|Yes|
|[ArticleCustomerScriptingService](#articlecustomerscriptingservice)|articleCustomerService|Service for processing article-customer relations in scripts|Yes|
|[ArticleListingScriptingService](#articlelistingscriptingservice)|articleListingService|Service for processing article listings in scripts|Yes|
|[ArticleScriptingService](#articlescriptingservice)|articleService|Service for processing articles in scripts|Yes|
|[ArticleStorageScriptingService](#articlestoragescriptingservice)|articleStorageService|Service for processing article-storage relations in scripts|Yes|
|[ArticleSupplierScriptingService](#articlesupplierscriptingservice)|articleSupplierService|Service for processing article-supplier relations in scripts|Yes|
|[AssetScriptingService](#assetscriptingservice)|assetService|Service for processing assets in scripts|Yes|
|[AssetTypeScriptingService](#assettypescriptingservice)|assetTypeService|Service for processing asset types in scripts|Yes|
|[BundleSchemaScriptingService](#bundleschemascriptingservice)|bundleSchemaService|Service for processing article-bundle relations in scripts|Yes|
|[CommissionAssignmentScriptingService](#commissionassignmentscriptingservice)|commissionAssignmentService|Service for processing commission assignments|Yes|
|[CrmActivityScriptingService](#crmactivityscriptingservice)|crmActivityService|Service for processing CRM activities|Yes|
|[CrmDealScriptingService](#crmdealscriptingservice)|crmDealService|Service for processing deals|Yes|
|[CrmDocumentRefScriptingService](#crmdocumentrefscriptingservice)|crmDocumentRefService|Management of CRM document references|Yes|
|[CrmProjectScriptingService](#crmprojectscriptingservice)|crmProjectService|Service for processing projects|Yes|
|[CrmTaskScriptingService](#crmtaskscriptingservice)|crmTaskService|Service for processing CRM tasks|Yes|
|[DeliveryMethodScriptingService](#deliverymethodscriptingservice)|deliveryMethodService|Management of delivery methods|Yes|
|[DeliveryTermScriptingService](#deliverytermscriptingservice)|deliveryTermService|Management of delivery terms|Yes|
|[DocumentScriptingService](#documentscriptingservice)|documentService|Service to process documents|Yes|
|[dtoFactory](#dtofactory)|dtoFactory|Creates DTOs for use in the script|Yes|
|[DunningScriptingService](#dunningscriptingservice)|dunningService|Service for processing dunning letters|Yes|
|[FreePrintingScriptingService](#freeprintingscriptingservice)|freePrintingService|Triggers free printing for supported output modules|Yes|
|[FreeSequencerScriptingService](#freesequencerscriptingservice)|freeSequencerService|Requests new numbers from number ranges|Yes|
|[HttpClientScriptingService](#httpclientscriptingservice)|httpClientService|HTTP client in scripting|Yes|
|[ScriptingIOFactory](#scriptingiofactory)|ioFactory|Factory for creating writers and output streams|Yes|
|[LoggingScriptingService](#loggingscriptingservice)|logger|Logging in scripting|Yes|
|[OpenItemScriptingService](#openitemscriptingservice)|openItemService|Service for processing open items|Yes|
|[ScriptOutputHelperService](#scriptoutputhelperservice)|outputHelper|Output support methods|Yes|
|[PaymentMethodScriptingService](#paymentmethodscriptingservice)|paymentMethodService|Management of payment methods|Yes|
|[PaymentTermScriptingService](#paymenttermscriptingservice)|paymentTermService|Management of payment terms|Yes|
|[ProductPriceScriptingService](#productpricescriptingservice)|priceService|Service for processing product prices in scripts|Yes|
|[ProductGroupScriptingService](#productgroupscriptingservice)|productGroupService|Service for processing product groups in scripts|Yes|
|[ProductMainGroupScriptingService](#productmaingroupscriptingservice)|productMainGroupService|Service for processing main product groups in scripts|Yes|
|[ProductScriptingService](#productscriptingservice)|productService|Service for processing products in scripts|Yes|
|[ScenarioScriptingService](#scenarioscriptingservice)|scenarioService|Service for processing ScenarioActualValue|Yes|
|[ShelfDocumentScriptingService](#shelfdocumentscriptingservice)|shelfDocumentService|Service for processing shelf documents|Yes|
|[StockScriptingService](#stockscriptingservice)|stockService|Service for stock queries and storage bookings in scripts|Yes|
|[TagScriptingService](#tagscriptingservice)|tagService|Service for using tags|Yes|
|[TextEnumerationScriptingService](#textenumerationscriptingservice)|textEnumerationService|Service for processing text enumerations|Yes|
|[TextTemplateScriptingService](#texttemplatescriptingservice)|textTemplateService|Service for processing TextTemplates in scripts|Yes|
|[UserAndGroupScriptingService](#userandgroupscriptingservice)|userAndGroupService|Reading users and user groups|Yes|
|[ScriptingUtilities](#scriptingutilities)|utils|Helper methods for use in scripting|Yes|
|[VariantAttributeListingScriptingService](#variantattributelistingscriptingservice)|variantAttributeListingService|Service for processing variant attribute listings in scripts|Yes|
|[VariantAttributeScriptingService](#variantattributescriptingservice)|variantAttributeService|Service for processing variant attributes in scripts|Yes|
|[VariantSchemaScriptingService](#variantschemascriptingservice)|variantSchemaService|Service for processing variant schemas in scripts|Yes|
|[VariantValueListingScriptingService](#variantvaluelistingscriptingservice)|variantValueListingService|Service for processing variant attribute value listings in scripts|Yes|
|[VariantValueScriptingService](#variantvaluescriptingservice)|variantValueService|Service for processing variant values in scripts|Yes|
|[VqlScriptingService](#vqlscriptingservice)|vqlService|Service to execute vql queries|Yes|



## ScriptingUtilities
### Description
Helper methods for use in scripting

### Methods

_**concatLists**_

Concatenates two lists

_Return type:_ _Array<object>_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_Array<object>_|firstList|First list|No|
|_Array<object>_|secondList|Second list|No|


_**dateNow**_

Current date

_Return type:_ [ScriptingDate](types.md#scriptingdate)

_**dateTimeNow**_

Current date-time value

_Return type:_ [ScriptingDateTime](types.md#scriptingdatetime)

_**newBigDecimal**_

Creates a new BigDecimal instance

_Return type:_ _number_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_object_|value|The source value|Yes|


_**newBigDecimal**_

Creates a new BigDecimal instance

_Return type:_ _number_

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_object_|value|The source value|Yes|
|_number_|scale|Number of decimal places|Yes|


_**toApiReference**_

Creates an API reference

_Return type:_ [ApiObjectReference](types.md#apiobjectreference)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_object_|source|The source object|No|



## ShelfDocumentScriptingService
### Description
Service for processing shelf documents

### Methods

_**create**_

Creates a document. The content must be uploaded separately.

_Return type:_ [ShelfDocument](types.md#shelfdocument)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|fileName|File name|Yes|
|_string_|documentTypeKey|Key of the document type|Yes|


_**createAttribution**_

Creates a new attribution between a DMS document and a business object

_Return type:_ [ShelfDocumentAttribution](types.md#shelfdocumentattribution)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ShelfDocumentAttribution](types.md#shelfdocumentattribution)|attribution|The attribution to create|Yes|


_**createDmsOutputStream**_

Creates an OutputStream that uploads the written data as a file to the DMS

_Return type:_ [DmsOutputStream](types.md#dmsoutputstream)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|shelfDocumentId|ID of the document|Yes|
|_string_|fileName|File name|Yes|


_**deleteAttribution**_

Deletes a DMS attribution

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|attributionId|ID of the attribution|Yes|


_**downloadIntoDMS**_

Downloads a file from a URL and creates a new DMS document

_Return type:_ [ShelfDocument](types.md#shelfdocument)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|url|Download URL|Yes|
|_string_|documentTypeKey|Key of the document type|Yes|


_**downloadIntoDMS**_

Downloads a file from a URL with authentication and creates a new DMS document

_Return type:_ [ShelfDocument](types.md#shelfdocument)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|url|Download URL|Yes|
|[EScriptingAuthenticationType](types.md#escriptingauthenticationtype)|authenticationType|Authentication type (BASIC_AUTH, BEARER_TOKEN)|Yes|
|_string_|authValue|Authentication value — placeholder (e.g. {{secret:myApi:token}}) or plain text. For BASIC_AUTH in the format 'username:password'.|Yes|
|_string_|documentTypeKey|Key of the document type|Yes|


_**findShelfDocumentTypeByKey**_

Finds a document type by its key

_Return type:_ [ShelfDocumentType](types.md#shelfdocumenttype)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|key|The key of a document type|Yes|


_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[ShelfDocument](types.md#shelfdocument)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [ShelfDocument](types.md#shelfdocument)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**setDeletionState**_

Sets the deletion state of a document

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|shelfDocumentId|ID of the document|Yes|
|[EShelfDocumentDeletionState](types.md#eshelfdocumentdeletionstate)|newState|New deletion state|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [ShelfDocument](types.md#shelfdocument)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ShelfDocument](types.md#shelfdocument)|toUpdate|The DTO to update|Yes|


_**updateAttribution**_

Updates an existing DMS attribution

_Return type:_ [ShelfDocumentAttribution](types.md#shelfdocumentattribution)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[ShelfDocumentAttribution](types.md#shelfdocumentattribution)|attribution|The attribution to update|Yes|



## StockScriptingService
### Description
Service for stock queries and storage bookings in scripts

### Methods

_**bookBulkStockTransfer**_

Executes a bulk stock transfer

_Return type:_ [BulkTransferResult](types.md#bulktransferresult)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[BulkTransferRequestApi](types.md#bulktransferrequestapi)|bulkStockTransfer|Instructions for the stock transfers|Yes|


_**bookManualStockMovement**_

Books a manual stock movement

_Return type:_ [Stock](types.md#stock)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[StockMovementManualApi](types.md#stockmovementmanualapi)|stockMovementManual|Information for executing the manual storage booking|Yes|


_**bookStockTransfer**_

Books a stock transfer

_Return type:_ [StockTransferResult](types.md#stocktransferresult)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[StockTransferApi](types.md#stocktransferapi)|stockTransfer|Details of the stock transfer|Yes|


_**findAllByArticleAndStorageBin**_

Returns all stocks of an article in a storage bin

_Return type:_ Array<[Stock](types.md#stock)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|[Long](types.md#long)|storageBinId|ID of the storage bin|Yes|


_**findByArticleAndStorage**_

Returns all stocks of an article in a storage

_Return type:_ Array<[Stock](types.md#stock)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleId|ID of the article|Yes|
|[Long](types.md#long)|storageId|ID of the storage|Yes|


_**findByArticleSerialNumberAndStorage**_

Returns all stocks of an article serial number in a storage

_Return type:_ Array<[Stock](types.md#stock)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleSerialNumberId|ID of the article serial number|Yes|
|[Long](types.md#long)|storageId|ID of the storage|Yes|


_**findByArticleSerialNumberAndStorageBin**_

Returns the stock of an article serial number in a storage bin

_Return type:_ [Stock](types.md#stock)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|articleSerialNumberId|ID of the article serial number|Yes|
|[Long](types.md#long)|storageBinId|ID of the storage bin|Yes|



## TagScriptingService
### Description
Service for using tags

### Methods

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[TagDto](types.md#tagdto)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [TagDto](types.md#tagdto)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|



## TextEnumerationScriptingService
### Description
Service for processing text enumerations

### Methods

_**activate**_

Activates a text enumeration

_Return type:_ [TextEnumGet](types.md#textenumget)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the text enumeration to activate|Yes|


_**create**_

Creates a text enumeration

_Return type:_ [TextEnumGet](types.md#textenumget)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[TextEnumCreate](types.md#textenumcreate)|toCreate|The text enumeration to create|Yes|


_**deactivate**_

Deactivates a text enumeration

_Return type:_ [TextEnumGet](types.md#textenumget)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the text enumeration to deactivate|Yes|


_**deleteById**_

Deletes a text enumeration

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the text enumeration to delete|Yes|


_**getNewCreateDto**_

Creates a new DTO instance for creating a text enumeration

_Return type:_ [TextEnumCreate](types.md#textenumcreate)

_**readAllById**_

Reads a list of text enumerations by their IDs

_Return type:_ Array<[TextEnumGet](types.md#textenumget)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the text enumerations|Yes|


_**readById**_

Reads a text enumeration by its ID

_Return type:_ [TextEnumGet](types.md#textenumget)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the text enumeration|Yes|


_**update**_

Updates a text enumeration

_Return type:_ [TextEnumGet](types.md#textenumget)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[TextEnumGet](types.md#textenumget)|toUpdate|The text enumeration to update|Yes|



## TextTemplateScriptingService
### Description
Service for processing TextTemplates in scripts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [TextTemplate](types.md#texttemplate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**create**_

Persists a DTO

_Return type:_ [TextTemplate](types.md#texttemplate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[TextTemplate](types.md#texttemplate)|toCreate|The DTO to persist|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [TextTemplate](types.md#texttemplate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [TextTemplate](types.md#texttemplate)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[TextTemplate](types.md#texttemplate)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [TextTemplate](types.md#texttemplate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [TextTemplate](types.md#texttemplate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[TextTemplate](types.md#texttemplate)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [TextTemplate](types.md#texttemplate)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[TextTemplate](types.md#texttemplate)|toUpdate|The DTO to update|Yes|



## UserAndGroupScriptingService
### Description
Reading users and user groups

### Methods

_**findGroupById**_

Finds a user group by its ID

_Return type:_ [Group](types.md#group)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|groupId|ID of a user group|Yes|


_**findGroupByLabel**_

Finds a user group by its label

_Return type:_ [Group](types.md#group)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|groupLabel|Label of a user group|Yes|


_**findUserById**_

Finds a user by its ID

_Return type:_ [User](types.md#user)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|userId|ID of a user|Yes|


_**findUserByName**_

Finds a user by its user name

_Return type:_ [User](types.md#user)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|userName|User name|Yes|


_**getCurrentUser**_

Returns the current user

_Return type:_ [User](types.md#user)


## VariantAttributeListingScriptingService
### Description
Service for processing variant attribute listings in scripts

### Methods

_**create**_

Persists a DTO

_Return type:_ [VariantAttributeListing](types.md#variantattributelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantAttributeListing](types.md#variantattributelisting)|toCreate|The DTO to persist|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [VariantAttributeListing](types.md#variantattributelisting)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[VariantAttributeListing](types.md#variantattributelisting)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [VariantAttributeListing](types.md#variantattributelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [VariantAttributeListing](types.md#variantattributelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantAttributeListing](types.md#variantattributelisting)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [VariantAttributeListing](types.md#variantattributelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantAttributeListing](types.md#variantattributelisting)|toUpdate|The DTO to update|Yes|



## VariantAttributeScriptingService
### Description
Service for processing variant attributes in scripts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [VariantAttribute](types.md#variantattribute)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**create**_

Persists a DTO

_Return type:_ [VariantAttribute](types.md#variantattribute)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantAttribute](types.md#variantattribute)|toCreate|The DTO to persist|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [VariantAttribute](types.md#variantattribute)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [VariantAttribute](types.md#variantattribute)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[VariantAttribute](types.md#variantattribute)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [VariantAttribute](types.md#variantattribute)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [VariantAttribute](types.md#variantattribute)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantAttribute](types.md#variantattribute)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [VariantAttribute](types.md#variantattribute)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantAttribute](types.md#variantattribute)|toUpdate|The DTO to update|Yes|



## VariantSchemaScriptingService
### Description
Service for processing variant schemas in scripts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [VariantSchema](types.md#variantschema)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**create**_

Persists a DTO

_Return type:_ [VariantSchema](types.md#variantschema)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantSchema](types.md#variantschema)|toCreate|The DTO to persist|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [VariantSchema](types.md#variantschema)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [VariantSchema](types.md#variantschema)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[VariantSchema](types.md#variantschema)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [VariantSchema](types.md#variantschema)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [VariantSchema](types.md#variantschema)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantSchema](types.md#variantschema)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [VariantSchema](types.md#variantschema)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantSchema](types.md#variantschema)|toUpdate|The DTO to update|Yes|



## VariantValueListingScriptingService
### Description
Service for processing variant attribute value listings in scripts

### Methods

_**create**_

Persists a DTO

_Return type:_ [VariantValueListing](types.md#variantvaluelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantValueListing](types.md#variantvaluelisting)|toCreate|The DTO to persist|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**getNewDto**_

Creates a new DTO instance

_Return type:_ [VariantValueListing](types.md#variantvaluelisting)

_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[VariantValueListing](types.md#variantvaluelisting)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [VariantValueListing](types.md#variantvaluelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**store**_

Persists a DTO

_Return type:_ [VariantValueListing](types.md#variantvaluelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantValueListing](types.md#variantvaluelisting)|toStore|The DTO to persist|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [VariantValueListing](types.md#variantvaluelisting)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantValueListing](types.md#variantvaluelisting)|toUpdate|The DTO to update|Yes|



## VariantValueScriptingService
### Description
Service for processing variant values in scripts

### Methods

_**activate**_

Activates a DTO

_Return type:_ [VariantValue](types.md#variantvalue)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToActivate|ID of the DTO to activate|Yes|


_**createValue**_

Creates a variant value for an attribute

_Return type:_ [VariantValue](types.md#variantvalue)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|attributeId|ID of the attribute|Yes|
|[VariantValue](types.md#variantvalue)|value|The variant value to create|Yes|


_**createValues**_

Creates multiple variant values for an attribute

_Return type:_ Array<[VariantValue](types.md#variantvalue)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|attributeId|ID of the attribute|Yes|
|Array<[VariantValue](types.md#variantvalue)>|values|The variant values to create|Yes|


_**deactivate**_

Deactivates a DTO

_Return type:_ [VariantValue](types.md#variantvalue)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|idToDeactivate|ID of the DTO to deactivate|Yes|


_**deleteById**_

Deletes an entity

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the entity to delete|Yes|


_**findAllByAttributeId**_

Returns all variant values of an attribute

_Return type:_ Array<[VariantValue](types.md#variantvalue)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|attributeId|ID of the attribute|Yes|


_**readAllById**_

Reads a list of DTOs

_Return type:_ Array<[VariantValue](types.md#variantvalue)>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|Array<[Long](types.md#long)>|ids|IDs of the DTOs to read|Yes|


_**readById**_

Reads a DTO

_Return type:_ [VariantValue](types.md#variantvalue)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[Long](types.md#long)|id|ID of the DTO to read|Yes|


_**update**_

Updates a persisted DTO

_Return type:_ [VariantValue](types.md#variantvalue)

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|[VariantValue](types.md#variantvalue)|toUpdate|The DTO to update|Yes|



## VqlScriptingService
### Description
Service to execute vql queries

### Methods

_**query**_

Executes a VQL query with parameters

_Return type:_ Array<_Map<string,object>_>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|vql|The VQL query to execute|Yes|
|_number_|limit|Maximum number of result records|Yes|


_**query**_

Executes a VQL query with parameters

_Return type:_ Array<_Map<string,object>_>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|vql|The VQL query to execute|Yes|
|_number_|limit|Maximum number of result records|Yes|
|Map<string,_Array<object>_>|variablesWithValues|Variables with values for executing the VQL query|Yes|


_**queryAll**_

Executes a VQL query with parameters

_Return type:_ Array<_Map<string,object>_>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|vql|The VQL query to execute|Yes|


_**queryAll**_

Executes a VQL query with parameters

_Return type:_ Array<_Map<string,object>_>

| Datatype | Name | Description | Required |
| :------- | :--: | :---------- | :------- |
|_string_|vql|The VQL query to execute|Yes|
|Map<string,_Array<object>_>|variablesWithValues|Variables with values for executing the VQL query|Yes|



## dtoFactory
### Description
Creates DTOs for use in the script

### Methods

_**createAccount**_

Creates a new instance of Account

_Return type:_ [Account](types.md#account)

_**createAccountAddress**_

Creates a new instance of AccountAddress

_Return type:_ [AccountAddress](types.md#accountaddress)

_**createAccountBankdetail**_

Creates a new instance of AccountBankdetail

_Return type:_ [AccountBankdetail](types.md#accountbankdetail)

_**createAccountLoanValue**_

Creates a new instance of AccountLoanValue

_Return type:_ [AccountLoanValue](types.md#accountloanvalue)

_**createAccountManufacturer**_

Creates a new instance of AccountManufacturer

_Return type:_ [AccountManufacturer](types.md#accountmanufacturer)

_**createAccountManufacturerDescription**_

Creates a new instance of AccountManufacturerDescription

_Return type:_ [AccountManufacturerDescription](types.md#accountmanufacturerdescription)

_**createAccountPerson**_

Creates a new instance of AccountPerson

_Return type:_ [AccountPerson](types.md#accountperson)

_**createAccountRelation**_

Creates a new instance of AccountRelation

_Return type:_ [AccountRelation](types.md#accountrelation)

_**createAdditionalParameter**_

Creates a new instance of AdditionalParameter

_Return type:_ [AdditionalParameter](types.md#additionalparameter)

_**createApiCreatableReference**_

Creates a new instance of ApiCreatableReference

_Return type:_ [ApiCreatableReference](types.md#apicreatablereference)

_**createApiObjectReference**_

Creates a new instance of ApiObjectReference

_Return type:_ [ApiObjectReference](types.md#apiobjectreference)

_**createArticle**_

Creates a new instance of Article

_Return type:_ [Article](types.md#article)

_**createArticleAssetInformation**_

Creates a new instance of ArticleAssetInformation

_Return type:_ [ArticleAssetInformation](types.md#articleassetinformation)

_**createArticleAvailabilityDetermination**_

Creates a new instance of ArticleAvailabilityDetermination

_Return type:_ [ArticleAvailabilityDetermination](types.md#articleavailabilitydetermination)

_**createArticleIdentifier**_

Creates a new instance of ArticleIdentifier

_Return type:_ [ArticleIdentifier](types.md#articleidentifier)

_**createArticleListing**_

Creates a new instance of ArticleListing

_Return type:_ [ArticleListing](types.md#articlelisting)

_**createArticleListing$WithDefaults_List_ArticleIdentifier**_

Creates a new instance of ArticleListing$WithDefaults_List_ArticleIdentifier

_Return type:_ [ArticleListing$WithDefaults_List_ArticleIdentifier](types.md#articlelistingwithdefaults_list_articleidentifier)

_**createArticleListing$WithDefaults_String**_

Creates a new instance of ArticleListing$WithDefaults_String

_Return type:_ [ArticleListing$WithDefaults_String](types.md#articlelistingwithdefaults_string)

_**createArticlePrintLabelSettings**_

Creates a new instance of ArticlePrintLabelSettings

_Return type:_ [ArticlePrintLabelSettings](types.md#articleprintlabelsettings)

_**createArticleSerialNumber**_

Creates a new instance of ArticleSerialNumber

_Return type:_ [ArticleSerialNumber](types.md#articleserialnumber)

_**createAssemblyComponentReturnLine**_

Creates a new instance of AssemblyComponentReturnLine

_Return type:_ [AssemblyComponentReturnLine](types.md#assemblycomponentreturnline)

_**createAssetType**_

Creates a new instance of AssetType

_Return type:_ [AssetType](types.md#assettype)

_**createBulkTransferRequestApi**_

Creates a new instance of BulkTransferRequestApi

_Return type:_ [BulkTransferRequestApi](types.md#bulktransferrequestapi)

_**createBulkTransferResult**_

Creates a new instance of BulkTransferResult

_Return type:_ [BulkTransferResult](types.md#bulktransferresult)

_**createBundleUnitTypeRatio**_

Creates a new instance of BundleUnitTypeRatio

_Return type:_ [BundleUnitTypeRatio](types.md#bundleunittyperatio)

_**createContact**_

Creates a new instance of Contact

_Return type:_ [Contact](types.md#contact)

_**createCountryReference**_

Creates a new instance of CountryReference

_Return type:_ [CountryReference](types.md#countryreference)

_**createCreateNewDocumentRequest**_

Creates a new instance of CreateNewDocumentRequest

_Return type:_ [CreateNewDocumentRequest](types.md#createnewdocumentrequest)

_**createCrmActivity**_

Creates a new instance of CrmActivity

_Return type:_ [CrmActivity](types.md#crmactivity)

_**createCrmActivityOffHours**_

Creates a new instance of CrmActivityOffHours

_Return type:_ [CrmActivityOffHours](types.md#crmactivityoffhours)

_**createCrmActivityType**_

Creates a new instance of CrmActivityType

_Return type:_ [CrmActivityType](types.md#crmactivitytype)

_**createCrmChecklistItem**_

Creates a new instance of CrmChecklistItem

_Return type:_ [CrmChecklistItem](types.md#crmchecklistitem)

_**createCrmDeal**_

Creates a new instance of CrmDeal

_Return type:_ [CrmDeal](types.md#crmdeal)

_**createCrmObjectRef**_

Creates a new instance of CrmObjectRef

_Return type:_ [CrmObjectRef](types.md#crmobjectref)

_**createCrmParticipant**_

Creates a new instance of CrmParticipant

_Return type:_ [CrmParticipant](types.md#crmparticipant)

_**createCrmProject**_

Creates a new instance of CrmProject

_Return type:_ [CrmProject](types.md#crmproject)

_**createCrmReference**_

Creates a new instance of CrmReference

_Return type:_ [CrmReference](types.md#crmreference)

_**createCrmReminder**_

Creates a new instance of CrmReminder

_Return type:_ [CrmReminder](types.md#crmreminder)

_**createCrmState**_

Creates a new instance of CrmState

_Return type:_ [CrmState](types.md#crmstate)

_**createCrmSubType**_

Creates a new instance of CrmSubType

_Return type:_ [CrmSubType](types.md#crmsubtype)

_**createCrmTask**_

Creates a new instance of CrmTask

_Return type:_ [CrmTask](types.md#crmtask)

_**createCrmTaskForm**_

Creates a new instance of CrmTaskForm

_Return type:_ [CrmTaskForm](types.md#crmtaskform)

_**createCrmTaskLine**_

Creates a new instance of CrmTaskLine

_Return type:_ [CrmTaskLine](types.md#crmtaskline)

_**createCrmTaskParticipant**_

Creates a new instance of CrmTaskParticipant

_Return type:_ [CrmTaskParticipant](types.md#crmtaskparticipant)

_**createCrmTaskPriceModifier**_

Creates a new instance of CrmTaskPriceModifier

_Return type:_ [CrmTaskPriceModifier](types.md#crmtaskpricemodifier)

_**createCurrencyReference**_

Creates a new instance of CurrencyReference

_Return type:_ [CurrencyReference](types.md#currencyreference)

_**createCustomFieldWithDefaults**_

Creates a new instance of ArticleListing$CustomFieldWithDefaults

_Return type:_ [ArticleListing$CustomFieldWithDefaults](types.md#articlelistingcustomfieldwithdefaults)

_**createCustomer**_

Creates a new instance of Customer

_Return type:_ [Customer](types.md#customer)

_**createDangerousGoodInformation**_

Creates a new instance of DangerousGoodInformation

_Return type:_ [DangerousGoodInformation](types.md#dangerousgoodinformation)

_**createDateRange**_

Creates a new instance of PicklistTemplate$DateRange

_Return type:_ [PicklistTemplate$DateRange](types.md#picklisttemplatedaterange)

_**createDisassemblyRequest**_

Creates a new instance of DisassemblyRequest

_Return type:_ [DisassemblyRequest](types.md#disassemblyrequest)

_**createDocument**_

Creates a new instance of Document

_Return type:_ [Document](types.md#document)

_**createDocumentAdditionalInfo**_

Creates a new instance of DocumentAdditionalInfo

_Return type:_ [DocumentAdditionalInfo](types.md#documentadditionalinfo)

_**createDocumentAddress**_

Creates a new instance of DocumentAddress

_Return type:_ [DocumentAddress](types.md#documentaddress)

_**createDocumentContractDetail**_

Creates a new instance of DocumentContractDetail

_Return type:_ [DocumentContractDetail](types.md#documentcontractdetail)

_**createDocumentFabricationDetail**_

Creates a new instance of DocumentFabricationDetail

_Return type:_ [DocumentFabricationDetail](types.md#documentfabricationdetail)

_**createDocumentFinanceBooking**_

Creates a new instance of DocumentFinanceBooking

_Return type:_ [DocumentFinanceBooking](types.md#documentfinancebooking)

_**createDocumentLine**_

Creates a new instance of DocumentLine

_Return type:_ [DocumentLine](types.md#documentline)

_**createDocumentLineBooking**_

Creates a new instance of DocumentLineBooking

_Return type:_ [DocumentLineBooking](types.md#documentlinebooking)

_**createDocumentLineCommission**_

Creates a new instance of DocumentLineCommission

_Return type:_ [DocumentLineCommission](types.md#documentlinecommission)

_**createDocumentLineComponent**_

Creates a new instance of DocumentLineComponent

_Return type:_ [DocumentLineComponent](types.md#documentlinecomponent)

_**createDocumentLineComponentFabricationDetail**_

Creates a new instance of DocumentLineComponentFabricationDetail

_Return type:_ [DocumentLineComponentFabricationDetail](types.md#documentlinecomponentfabricationdetail)

_**createDocumentLineCostDistribution**_

Creates a new instance of DocumentLineCostDistribution

_Return type:_ [DocumentLineCostDistribution](types.md#documentlinecostdistribution)

_**createDocumentLineFabricationBookedComponent**_

Creates a new instance of DocumentLineFabricationBookedComponent

_Return type:_ [DocumentLineFabricationBookedComponent](types.md#documentlinefabricationbookedcomponent)

_**createDocumentLineFabricationComponent**_

Creates a new instance of DocumentLineFabricationComponent

_Return type:_ [DocumentLineFabricationComponent](types.md#documentlinefabricationcomponent)

_**createDocumentLineFabricationDetail**_

Creates a new instance of DocumentLineFabricationDetail

_Return type:_ [DocumentLineFabricationDetail](types.md#documentlinefabricationdetail)

_**createDocumentLineFabricationDetailSerialNumber**_

Creates a new instance of DocumentLineFabricationDetailSerialNumber

_Return type:_ [DocumentLineFabricationDetailSerialNumber](types.md#documentlinefabricationdetailserialnumber)

_**createDocumentLinePatchRequest**_

Creates a new instance of DocumentLinePatchRequest

_Return type:_ [DocumentLinePatchRequest](types.md#documentlinepatchrequest)

_**createDocumentLinePosDetail**_

Creates a new instance of DocumentLinePosDetail

_Return type:_ [DocumentLinePosDetail](types.md#documentlineposdetail)

_**createDocumentLineRef**_

Creates a new instance of DocumentLineRef

_Return type:_ [DocumentLineRef](types.md#documentlineref)

_**createDocumentLineReturnDetail**_

Creates a new instance of DocumentLineReturnDetail

_Return type:_ [DocumentLineReturnDetail](types.md#documentlinereturndetail)

_**createDocumentPatchRequest**_

Creates a new instance of DocumentPatchRequest

_Return type:_ [DocumentPatchRequest](types.md#documentpatchrequest)

_**createDocumentPosDetail**_

Creates a new instance of DocumentPosDetail

_Return type:_ [DocumentPosDetail](types.md#documentposdetail)

_**createDocumentPosPayment**_

Creates a new instance of DocumentPosPayment

_Return type:_ [DocumentPosPayment](types.md#documentpospayment)

_**createDocumentPriceModifier**_

Creates a new instance of DocumentPriceModifier

_Return type:_ [DocumentPriceModifier](types.md#documentpricemodifier)

_**createDocumentRef**_

Creates a new instance of DocumentRef

_Return type:_ [DocumentRef](types.md#documentref)

_**createDocumentShippingCost**_

Creates a new instance of DocumentShippingCost

_Return type:_ [DocumentShippingCost](types.md#documentshippingcost)

_**createDocumentTax**_

Creates a new instance of DocumentTax

_Return type:_ [DocumentTax](types.md#documenttax)

_**createDocumentText**_

Creates a new instance of DocumentText

_Return type:_ [DocumentText](types.md#documenttext)

_**createDocumentTransferToStateRequest**_

Creates a new instance of DocumentTransferToStateRequest

_Return type:_ [DocumentTransferToStateRequest](types.md#documenttransfertostaterequest)

_**createDocumentTransferToTypeRequest**_

Creates a new instance of DocumentTransferToTypeRequest

_Return type:_ [DocumentTransferToTypeRequest](types.md#documenttransfertotyperequest)

_**createDocumentType**_

Creates a new instance of DocumentType

_Return type:_ [DocumentType](types.md#documenttype)

_**createDocumentTypeFollowUp**_

Creates a new instance of DocumentTypeFollowUp

_Return type:_ [DocumentTypeFollowUp](types.md#documenttypefollowup)

_**createDocumentTypeLabel**_

Creates a new instance of DocumentTypeLabel

_Return type:_ [DocumentTypeLabel](types.md#documenttypelabel)

_**createDocumentTypeState**_

Creates a new instance of DocumentTypeState

_Return type:_ [DocumentTypeState](types.md#documenttypestate)

_**createDummySerialNumberStockTransferApi**_

Creates a new instance of DummySerialNumberStockTransferApi

_Return type:_ [DummySerialNumberStockTransferApi](types.md#dummyserialnumberstocktransferapi)

_**createExternalDocumentShippingCost**_

Creates a new instance of ExternalDocumentShippingCost

_Return type:_ [ExternalDocumentShippingCost](types.md#externaldocumentshippingcost)

_**createExternalDocumentWithTaxesLine**_

Creates a new instance of ExternalDocumentWithTaxesLine

_Return type:_ [ExternalDocumentWithTaxesLine](types.md#externaldocumentwithtaxesline)

_**createExternalDocumentWithTaxesRequest**_

Creates a new instance of ExternalDocumentWithTaxesRequest

_Return type:_ [ExternalDocumentWithTaxesRequest](types.md#externaldocumentwithtaxesrequest)

_**createFabricationComponentForProduction**_

Creates a new instance of FabricationComponentForProduction

_Return type:_ [FabricationComponentForProduction](types.md#fabricationcomponentforproduction)

_**createFabricationDefectiveRequest**_

Creates a new instance of FabricationDefectiveRequest

_Return type:_ [FabricationDefectiveRequest](types.md#fabricationdefectiverequest)

_**createFabricationProduceRequest**_

Creates a new instance of FabricationProduceRequest

_Return type:_ [FabricationProduceRequest](types.md#fabricationproducerequest)

_**createFabricationRemainingComponent**_

Creates a new instance of FabricationRemainingComponent

_Return type:_ [FabricationRemainingComponent](types.md#fabricationremainingcomponent)

_**createFabricationRevertRequest**_

Creates a new instance of FabricationRevertRequest

_Return type:_ [FabricationRevertRequest](types.md#fabricationrevertrequest)

_**createFabricationSerialNumber**_

Creates a new instance of FabricationSerialNumber

_Return type:_ [FabricationSerialNumber](types.md#fabricationserialnumber)

_**createGroup**_

Creates a new instance of Group

_Return type:_ [Group](types.md#group)

_**createIncomingGoodsTarget**_

Creates a new instance of DocumentAdditionalInfo$IncomingGoodsTarget

_Return type:_ [DocumentAdditionalInfo$IncomingGoodsTarget](types.md#documentadditionalinfoincominggoodstarget)

_**createIncomingGoodsTargetOfLine**_

Creates a new instance of DocumentAdditionalInfo$IncomingGoodsTargetOfLine

_Return type:_ [DocumentAdditionalInfo$IncomingGoodsTargetOfLine](types.md#documentadditionalinfoincominggoodstargetofline)

_**createLocalizedTextTemplateContent**_

Creates a new instance of LocalizedTextTemplateContent

_Return type:_ [LocalizedTextTemplateContent](types.md#localizedtexttemplatecontent)

_**createMetric**_

Creates a new instance of Article$Metric

_Return type:_ [Article$Metric](types.md#articlemetric)

_**createOrderSelectionOptions**_

Creates a new instance of PicklistTemplate$OrderSelectionOptions

_Return type:_ [PicklistTemplate$OrderSelectionOptions](types.md#picklisttemplateorderselectionoptions)

_**createPaymentTermRef**_

Creates a new instance of PaymentTermRef

_Return type:_ [PaymentTermRef](types.md#paymenttermref)

_**createPickTrolley**_

Creates a new instance of PickTrolley

_Return type:_ [PickTrolley](types.md#picktrolley)

_**createPickTrolleyBox**_

Creates a new instance of PickTrolleyBox

_Return type:_ [PickTrolleyBox](types.md#picktrolleybox)

_**createPicklist**_

Creates a new instance of Picklist

_Return type:_ [Picklist](types.md#picklist)

_**createPicklistCreationOptions**_

Creates a new instance of PicklistTemplate$PicklistCreationOptions

_Return type:_ [PicklistTemplate$PicklistCreationOptions](types.md#picklisttemplatepicklistcreationoptions)

_**createPicklistLine**_

Creates a new instance of PicklistLine

_Return type:_ [PicklistLine](types.md#picklistline)

_**createPicklistLineBooking**_

Creates a new instance of PicklistLineBooking

_Return type:_ [PicklistLineBooking](types.md#picklistlinebooking)

_**createPicklistLineComponent**_

Creates a new instance of PicklistLineComponent

_Return type:_ [PicklistLineComponent](types.md#picklistlinecomponent)

_**createPicklistProcessingOptions**_

Creates a new instance of PicklistTemplate$PicklistProcessingOptions

_Return type:_ [PicklistTemplate$PicklistProcessingOptions](types.md#picklisttemplatepicklistprocessingoptions)

_**createPicklistScript**_

Creates a new instance of PicklistTemplate$PicklistScript

_Return type:_ [PicklistTemplate$PicklistScript](types.md#picklisttemplatepicklistscript)

_**createPicklistTemplate**_

Creates a new instance of PicklistTemplate

_Return type:_ [PicklistTemplate](types.md#picklisttemplate)

_**createPriceSelectionCriteria**_

Creates a new instance of PriceSelectionCriteria

_Return type:_ [PriceSelectionCriteria](types.md#priceselectioncriteria)

_**createPrintedTranslatedField**_

Creates a new instance of DocumentAdditionalInfo$PrintedTranslatedField

_Return type:_ [DocumentAdditionalInfo$PrintedTranslatedField](types.md#documentadditionalinfoprintedtranslatedfield)

_**createProductArticleRef**_

Creates a new instance of ProductArticleRef

_Return type:_ [ProductArticleRef](types.md#productarticleref)

_**createRecommendedRetailPrice**_

Creates a new instance of RecommendedRetailPrice

_Return type:_ [RecommendedRetailPrice](types.md#recommendedretailprice)

_**createRequestDocument**_

Creates a new instance of RequestDocument

_Return type:_ [RequestDocument](types.md#requestdocument)

_**createRequestDocumentLine**_

Creates a new instance of RequestDocumentLine

_Return type:_ [RequestDocumentLine](types.md#requestdocumentline)

_**createRequestDocumentLineBooking**_

Creates a new instance of RequestDocumentLineBooking

_Return type:_ [RequestDocumentLineBooking](types.md#requestdocumentlinebooking)

_**createRequestDocumentLineCommission**_

Creates a new instance of RequestDocumentLineCommission

_Return type:_ [RequestDocumentLineCommission](types.md#requestdocumentlinecommission)

_**createRequestDocumentLineFabricationDetail**_

Creates a new instance of RequestDocumentLineFabricationDetail

_Return type:_ [RequestDocumentLineFabricationDetail](types.md#requestdocumentlinefabricationdetail)

_**createRequestDocumentLineShippingCostDetail**_

Creates a new instance of RequestDocumentLineShippingCostDetail

_Return type:_ [RequestDocumentLineShippingCostDetail](types.md#requestdocumentlineshippingcostdetail)

_**createRequestDocumentPriceModifier**_

Creates a new instance of RequestDocumentPriceModifier

_Return type:_ [RequestDocumentPriceModifier](types.md#requestdocumentpricemodifier)

_**createRequestDocumentText**_

Creates a new instance of RequestDocumentText

_Return type:_ [RequestDocumentText](types.md#requestdocumenttext)

_**createRevenueCalculation**_

Creates a new instance of RevenueCalculation

_Return type:_ [RevenueCalculation](types.md#revenuecalculation)

_**createSalesAgent**_

Creates a new instance of SalesAgent

_Return type:_ [SalesAgent](types.md#salesagent)

_**createScenarioActualValue**_

Creates a new instance of ScenarioActualValue

_Return type:_ [ScenarioActualValue](types.md#scenarioactualvalue)

_**createScenarioDimension**_

Creates a new instance of ScenarioDimension

_Return type:_ [ScenarioDimension](types.md#scenariodimension)

_**createScenarioDimensionValue**_

Creates a new instance of ScenarioDimensionValue

_Return type:_ [ScenarioDimensionValue](types.md#scenariodimensionvalue)

_**createScriptingReferenceable**_

Creates a new instance of ScriptingReferenceable

_Return type:_ [ScriptingReferenceable](types.md#scriptingreferenceable)

_**createSellerIdentifiers**_

Creates a new instance of DocumentAdditionalInfo$SellerIdentifiers

_Return type:_ [DocumentAdditionalInfo$SellerIdentifiers](types.md#documentadditionalinfoselleridentifiers)

_**createSequencerConfiguration**_

Creates a new instance of SequencerConfiguration

_Return type:_ [SequencerConfiguration](types.md#sequencerconfiguration)

_**createSequencerConfigurationDetail**_

Creates a new instance of SequencerConfigurationDetail

_Return type:_ [SequencerConfigurationDetail](types.md#sequencerconfigurationdetail)

_**createSerialNumberWithQuantityApi**_

Creates a new instance of SerialNumberWithQuantityApi

_Return type:_ [SerialNumberWithQuantityApi](types.md#serialnumberwithquantityapi)

_**createShelfDocument**_

Creates a new instance of ShelfDocument

_Return type:_ [ShelfDocument](types.md#shelfdocument)

_**createShelfDocumentAttribution**_

Creates a new instance of ShelfDocumentAttribution

_Return type:_ [ShelfDocumentAttribution](types.md#shelfdocumentattribution)

_**createShelfDocumentType**_

Creates a new instance of ShelfDocumentType

_Return type:_ [ShelfDocumentType](types.md#shelfdocumenttype)

_**createShelfFile**_

Creates a new instance of ShelfFile

_Return type:_ [ShelfFile](types.md#shelffile)

_**createShelfFileMetaData**_

Creates a new instance of ShelfFileMetaData

_Return type:_ [ShelfFileMetaData](types.md#shelffilemetadata)

_**createShelfShare**_

Creates a new instance of ShelfShare

_Return type:_ [ShelfShare](types.md#shelfshare)

_**createShelfTranslatableText**_

Creates a new instance of ShelfTranslatableText

_Return type:_ [ShelfTranslatableText](types.md#shelftranslatabletext)

_**createStock**_

Creates a new instance of Stock

_Return type:_ [Stock](types.md#stock)

_**createStockMovementManualApi**_

Creates a new instance of StockMovementManualApi

_Return type:_ [StockMovementManualApi](types.md#stockmovementmanualapi)

_**createStockTransferApi**_

Creates a new instance of StockTransferApi

_Return type:_ [StockTransferApi](types.md#stocktransferapi)

_**createStockTransferResult**_

Creates a new instance of StockTransferResult

_Return type:_ [StockTransferResult](types.md#stocktransferresult)

_**createStorageBinRef**_

Creates a new instance of StorageBinRef

_Return type:_ [StorageBinRef](types.md#storagebinref)

_**createSubFileInfo**_

Creates a new instance of SubFileInfo

_Return type:_ [SubFileInfo](types.md#subfileinfo)

_**createSupplier**_

Creates a new instance of Supplier

_Return type:_ [Supplier](types.md#supplier)

_**createTagDto**_

Creates a new instance of TagDto

_Return type:_ [TagDto](types.md#tagdto)

_**createTaskOutputFilterData**_

Creates a new instance of TaskOutputFilterData

_Return type:_ [TaskOutputFilterData](types.md#taskoutputfilterdata)

_**createTaxIdForeignCountry**_

Creates a new instance of TaxIdForeignCountry

_Return type:_ [TaxIdForeignCountry](types.md#taxidforeigncountry)

_**createTssSignature**_

Creates a new instance of TssSignature

_Return type:_ [TssSignature](types.md#tsssignature)

_**createUnitTypeReference**_

Creates a new instance of UnitTypeReference

_Return type:_ [UnitTypeReference](types.md#unittypereference)

_**createUpdateDocumentRequest**_

Creates a new instance of UpdateDocumentRequest

_Return type:_ [UpdateDocumentRequest](types.md#updatedocumentrequest)

_**createUser**_

Creates a new instance of User

_Return type:_ [User](types.md#user)

_**createVariantDescription**_

Creates a new instance of VariantDescription

_Return type:_ [VariantDescription](types.md#variantdescription)

_**createVariantValueReference**_

Creates a new instance of VariantValueReference

_Return type:_ [VariantValueReference](types.md#variantvaluereference)

