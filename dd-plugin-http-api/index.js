module.exports.handler = async (event) => {
  return {
    statusCode: 200,
    body: JSON.stringify(
      {
        time: (new Date()).toISOString()
      },
      null,
      2
    ),
  };
};
