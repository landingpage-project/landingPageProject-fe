import { useNode } from "@craftjs/core";
import styled from "styled-components";
import ContentEditableComponent from "../../Settings/ContentEditable";
import { TableSettings } from "./TableSettings";

// Styled Components
const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  position: relative; /* Để định vị Drag Handle */

  /* Hiệu ứng hiển thị Drag Handle khi hover */
  &:hover .drag-handle {
    opacity: 1;
    pointer-events: all;
  }

  /* Khi component được chọn (active), luôn hiện handle */
  &.selected .drag-handle {
    opacity: 1;
    pointer-events: all;
  }
`;

const StyledTable = styled.table<{
  $borderColor: string;
  $borderWidth: string;
  $borderStyle: string;
  $textAlign: string;
  $color: string;
  $headerBg: string;
  $evenBg: string;
  $oddBg: string;
  $padding: string;
  $fontWeight: string;
}>`
  width: 100%;
  border-collapse: collapse;
  color: ${(p) => p.$color};
  font-weight: ${(p) => p.$fontWeight};

  th,
  td {
    border-width: ${(p) => p.$borderWidth};
    border-style: ${(p) => p.$borderStyle};
    border-color: ${(p) => p.$borderColor};
    padding: ${(p) => p.$padding};
    text-align: ${(p) => p.$textAlign};
    min-width: 50px;
    position: relative;
  }

  thead th {
    background-color: ${(p) => p.$headerBg};
    font-weight: bold;
  }

  tbody tr:nth-child(even) {
    background-color: ${(p) => p.$evenBg};
  }
  tbody tr:nth-child(odd) {
    background-color: ${(p) => p.$oddBg};
  }

  .editable-cell:focus {
    outline: 2px solid #3b82f6;
    background-color: rgba(59, 130, 246, 0.1);
    z-index: 10;
  }
  .editable-cell {
    width: 100%;
    text-align: inherit;
    outline: none;
    justify-content: ${(p) =>
      p.$textAlign === "center"
        ? "center"
        : p.$textAlign === "right"
        ? "flex-end"
        : "flex-start"};
  }
`;

export const Table = ({
  data,
  hasHeader,
  color,
  borderColor,
  borderWidth,
  borderStyle,
  textAlign,
  headerBgColor,
  evenRowColor,
  oddRowColor,
  cellPadding,
  activeCell,
  fontWeight,
}: any) => {
  const {
    connectors: { connect },
    selected,
    actions: { setProp },
  } = useNode((state) => ({
    selected: state.events.selected,
  }));

  // Helper to normalize cell data
  const getCell = (cell: any) => {
    if (typeof cell === "string") {
      return { value: cell, rowSpan: 1, colSpan: 1, visible: true };
    }
    return {
      value: cell.value || "",
      rowSpan: cell.rowSpan || 1,
      colSpan: cell.colSpan || 1,
      visible: cell.visible !== undefined ? cell.visible : true,
    };
  };

  const handleCellChange = (
    rowIndex: number,
    colIndex: number,
    value: string
  ) => {
    setProp((p: any) => {
      // Ensure data structure is object-based
      const currentCell = p.data[rowIndex][colIndex];
      if (typeof currentCell === "string") {
        p.data[rowIndex][colIndex] = {
          value,
          rowSpan: 1,
          colSpan: 1,
          visible: true,
        };
      } else {
        p.data[rowIndex][colIndex].value = value;
      }
    }, 500);
  };

  const setActive = (row: number, col: number) => {
    setProp((p: any) => (p.activeCell = { row, col }));
  };

  return (
    <TableWrapper
      ref={(ref: any) => connect(ref)}
      className={`p-2 border border-transparent hover:border-blue-500 transition-colors ${
        selected ? "selected" : ""
      }`}
    >
      <StyledTable
        $color={color}
        $borderColor={borderColor}
        $borderWidth={borderWidth}
        $borderStyle={borderStyle}
        $textAlign={textAlign}
        $headerBg={headerBgColor}
        $evenBg={evenRowColor}
        $oddBg={oddRowColor}
        $padding={cellPadding}
        $fontWeight={fontWeight}
      >
        {/* Render Header */}
        {hasHeader && data.length > 0 && (
          <thead>
            <tr>
              {data[0].map((rawCell: any, colIndex: number) => {
                const cell = getCell(rawCell);
                if (!cell.visible) return null;

                const isActive =
                  activeCell?.row === 0 && activeCell?.col === colIndex;

                return (
                  <th
                    key={`head-${colIndex}`}
                    colSpan={cell.colSpan}
                    rowSpan={cell.rowSpan}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActive(0, colIndex);
                    }}
                    style={{
                      border: isActive ? "2px solid #abdcff" : undefined,
                    }}
                  >
                    <ContentEditableComponent
                      className="editable-cell"
                      html={cell.value}
                      onChange={(val) => handleCellChange(0, colIndex, val)}
                      tagName="div"
                    />
                  </th>
                );
              })}
            </tr>
          </thead>
        )}

        {/* Render Body */}
        <tbody>
          {data.slice(hasHeader ? 1 : 0).map((row: any[], rIndex: number) => {
            const actualRowIndex = hasHeader ? rIndex + 1 : rIndex;
            return (
              <tr key={`row-${actualRowIndex}`}>
                {row.map((rawCell: any, colIndex: number) => {
                  const cell = getCell(rawCell);
                  if (!cell.visible) return null;

                  const isActive =
                    activeCell?.row === actualRowIndex &&
                    activeCell?.col === colIndex;

                  return (
                    <td
                      key={`cell-${actualRowIndex}-${colIndex}`}
                      colSpan={cell.colSpan}
                      rowSpan={cell.rowSpan}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActive(actualRowIndex, colIndex);
                      }}
                      style={{
                        border: isActive ? "2px solid #abdcff" : undefined,
                      }}
                    >
                      <ContentEditableComponent
                        className="editable-cell"
                        html={cell.value}
                        onChange={(val) =>
                          handleCellChange(actualRowIndex, colIndex, val)
                        }
                        tagName="div"
                      />
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </StyledTable>
    </TableWrapper>
  );
};

Table.craft = {
  props: {
    // mock data table
    data: [
      [
        { value: "Tính năng", rowSpan: 1, colSpan: 1, visible: true },
        { value: "Gói Cơ bản", rowSpan: 1, colSpan: 1, visible: true },
        { value: "Gói Pro", rowSpan: 1, colSpan: 1, visible: true },
      ],
      [
        { value: "Người dùng", rowSpan: 1, colSpan: 1, visible: true },
        { value: "1 User", rowSpan: 1, colSpan: 1, visible: true },
        { value: "5 Users", rowSpan: 1, colSpan: 1, visible: true },
      ],
      [
        { value: "Dung lượng", rowSpan: 1, colSpan: 1, visible: true },
        { value: "10GB", rowSpan: 1, colSpan: 1, visible: true },
        { value: "100GB", rowSpan: 1, colSpan: 1, visible: true },
      ],
    ],
    hasHeader: true,
    color: "#333333",
    borderColor: "#e5e7eb",
    borderWidth: "1px",
    borderStyle: "solid",
    textAlign: "left",
    fontWeight: "normal",
    headerBgColor: "#f3f4f6",
    evenRowColor: "#ffffff",
    oddRowColor: "#f9fafb",
    cellPadding: "12px",
    activeCell: null,
  },
  related: {
    settings: TableSettings,
  },
  displayName: "Table",
};
