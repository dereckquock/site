import s from "./demos.module.css";

export function StickyTable() {
  return (
    <table className={s.table}>
      <thead>
        <tr>
          <th className={s.th} scope="row"></th>
          <th className={s.th} scope="col">Wednesday</th>
          <th className={s.th} scope="col">Thursday</th>
          <th className={s.th} scope="col">Friday</th>
          <th className={s.th} scope="col">Saturday</th>
          <th className={s.th} scope="col">Sunday</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th className={s.th} scope="row">8:00 AM</th>
          <td className={s.td}>Wake up</td>
          <td className={s.td}>Wake up</td>
          <td className={s.td}>Wake up</td>
          <td className={s.td}>Sleep in</td>
          <td className={s.td}>Sleep in</td>
        </tr>
        <tr>
          <th className={s.th} scope="row">8:30 AM</th>
          <td className={s.td}>Brush teeth</td>
          <td className={s.td}>Brush teeth</td>
          <td className={s.td}>Brush teeth</td>
          <td className={s.td}>Sleep in more</td>
          <td className={s.td}>Wake up</td>
        </tr>
        <tr>
          <th className={s.th} scope="row">9:00 AM</th>
          <td className={s.td}>Eat breakfast</td>
          <td className={s.td}>Eat breakfast</td>
          <td className={s.td}>Read</td>
          <td className={s.td}>Sleep in more</td>
          <td className={s.td}>Brush teeth</td>
        </tr>
        <tr>
          <th className={s.th} scope="row">9:30 AM</th>
          <td className={s.td}>Get coffee</td>
          <td className={s.td}>Get coffee</td>
          <td className={s.td}>Eat breakfast</td>
          <td className={s.td}>Wake up</td>
          <td className={s.td}>Eat breakfast</td>
        </tr>
        <tr>
          <th className={s.th} scope="row">10:00 AM</th>
          <td className={s.td}>Code</td>
          <td className={s.td}>Code</td>
          <td className={s.td}>Code</td>
          <td className={s.td}>Eat breakfast</td>
          <td className={s.td}>Get coffee</td>
        </tr>
        <tr>
          <th className={s.th} scope="row">10:30 AM</th>
          <td className={s.td}>Code</td>
          <td className={s.td}>Code</td>
          <td className={s.td}>Code</td>
          <td className={s.td}>Code</td>
          <td className={s.td}>Chill</td>
        </tr>
      </tbody>
    </table>
  );
}
