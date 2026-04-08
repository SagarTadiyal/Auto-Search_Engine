import Types "types/search";
import SearchMixin "mixins/search-api";
import SearchLib "lib/search";
import List "mo:core/List";

actor {
  let dataset = List.empty<Types.Item>();
  var nextId : Nat = SearchLib.seedDataset(dataset, 0);

  include SearchMixin(dataset, nextId);
};
