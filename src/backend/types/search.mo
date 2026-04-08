module {
  public type ItemId = Nat;
  public type Timestamp = Int;

  public type Item = {
    id : ItemId;
    title : Text;
    description : Text;
    category : Text;
    tags : [Text];
    createdAt : Timestamp;
  };

  public type SortOrder = {
    #relevance;
    #dateDesc;
  };

  public type SearchQuery = {
    text : Text;
    page : Nat;
    pageSize : Nat;
    sortOrder : SortOrder;
  };

  public type SearchResult = {
    items : [Item];
    totalCount : Nat;
    currentPage : Nat;
    totalPages : Nat;
  };
};
