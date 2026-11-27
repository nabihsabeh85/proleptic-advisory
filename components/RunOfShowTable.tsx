type Row = { minutes: string; segment: string };

type RunOfShowTableProps = {
  caption: string;
  minutesHeader: string;
  segmentHeader: string;
  rows: readonly Row[];
};

export function RunOfShowTable({
  caption,
  minutesHeader,
  segmentHeader,
  rows,
}: RunOfShowTableProps) {
  if (rows.length === 0) return null;
  return (
    <div className="overflow-hidden rounded-card border border-mist bg-white">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-mist text-ink">
            <th
              scope="col"
              className="w-[7.5rem] px-5 py-4 text-[15px] font-semibold md:w-44 md:px-8"
            >
              {minutesHeader}
            </th>
            <th scope="col" className="px-5 py-4 text-[15px] font-semibold md:px-8">
              {segmentHeader}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.minutes} className="border-t border-mist align-top">
              <th scope="row" className="px-5 py-4 font-semibold text-ink md:px-8">
                {row.minutes}
              </th>
              <td className="px-5 py-4 md:px-8">{row.segment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
