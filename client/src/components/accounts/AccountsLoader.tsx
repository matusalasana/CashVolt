
const AccountsLoader = () => {
  return (
    <div
      className="accounts-grid"
      role="status"
      aria-label="Loading accounts"
      aria-busy="true"
    >
      {[...Array(3)].map((_, i) => (
        <div className="account-skeleton" key={i}>
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
};

export default AccountsLoader;