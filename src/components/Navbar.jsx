

function Navbar() {

  return (
    <>
    <div className="flex justify-between p-2 *:flex *:gap-2">
      <form>
        <h1>medium</h1>
        <input type="text" name="query" placeholder="Search"/>
      </form>
      <div>
        <div>Write</div>
        <button title="Notification">notif</button>
        <button title="Account">J</button>
      </div>
    </div>
    </>
  )
}

export default Navbar