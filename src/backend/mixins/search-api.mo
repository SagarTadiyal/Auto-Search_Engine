import Types "../types/search";
import SearchLib "../lib/search";
import List "mo:core/List";
import Set "mo:core/Set";
import Text "mo:core/Text";
import Array "mo:core/Array";

mixin (dataset : List.List<Types.Item>, nextId : Nat) {
  public query func search(searchQuery : Types.SearchQuery) : async Types.SearchResult {
    SearchLib.searchItems(dataset, searchQuery);
  };

  public query func getItem(id : Types.ItemId) : async ?Types.Item {
    dataset.find(func(item) { item.id == id });
  };

  public query func listCategories() : async [Text] {
    let seen = Set.empty<Text>();
    dataset.forEach(func(item) {
      seen.add(item.category);
    });
    let arr = seen.toArray();
    arr.sort();
  };
};
