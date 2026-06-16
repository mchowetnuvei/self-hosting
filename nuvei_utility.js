const nuvei_utility = (function (window, document) {
	
  const _this = this;

  function show(elem) {
	  elem.classList.add('is-visible');
  };

  hide: (elem) => {
	  elem.classList.add('is-hide');
  };
  
  let cachedCredentials = null;
  getCredentials: () => {
    if (!cachedCredentials && 
        localStorage.getItem('merchantId') && 
        localStorage.getItem('siteId'))
    {
      cachedCredentials = {
        merchantId: localStorage.getItem('merchantId'),
        merchantSiteId: localStorage.getItem('siteId')
      };
    }
    return cachedCredentials? { ...cachedCredentials } : null;
  }
  
  setCredentials: (merchantId, siteId) => {
    localStorage.setItem('merchantId', merchantId);
    localStorage.setItem('siteId', siteId);
    return getCredentials();
  }

  document.addEventListener("DOMContentLoaded", (event) => { return function(event) {
      const stored_merchantId = localStorage.getItem('merchantId');
      const stored_siteId = localStorage.getItem('siteId');
      window.nuvei_credentials = _this.getCredentials();
}});

})(window, document);


console.warn("You have imported the Github Gist 'nuvei_utility.js'")
