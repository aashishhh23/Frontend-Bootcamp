function displayItems() {

    let start = (currentPage - 1) *itemsPerPage;
    let end = start + itemsPerPage;

    let paginatedItems = items.slice(start, end);

    console.log(paginatedItems);
}