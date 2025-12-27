class APIFunctionality {
  constructor(query, queryStr) {
    this.query=query;
    this.queryStr =queryStr;
  }

  // 🔍 Search functionality
  search() {
    const keyword = this.queryStr.keyword
      ? {
          name: {
            $regex: this.queryStr.keyword,
            $options: "i", // case-insensitive
          },
        }
      : {};

    this.query = this.query.find({ ...keyword });
    return this;
  }
  filter() {
    const queryCopy = { ...this.queryStr };

    // Fields to remove (search, pagination, etc.)
    const removeFields = ["keyword", "page", "limit"];
    removeFields.forEach((key) => delete queryCopy[key]);

    // Convert query object to string for Mongo operators
    let queryStr = JSON.stringify(queryCopy);

    // Replace operators like gte, lte, gt, lt with MongoDB syntax ($gte, $lte)
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte)\b/g, (match) => `$${match}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  pagination(resultPerPage) {
    const currentPage = Number(this.queryStr.page) || 1;
    const skip = resultPerPage * (currentPage - 1);

    this.query = this.query.limit(resultPerPage).skip(skip);
    return this;
  }
}



export default APIFunctionality;
