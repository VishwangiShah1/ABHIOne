import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./pagination.style";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const renderPageNumbers = () => {
    let pages = [];

    if (totalPages <= 5) {
      // Case 1: Show all pages directly
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Case 2: Show 5 pages at a time
      if (currentPage <= 3) {
        pages = [1, 2, 3, 4, 5];
      } else if (currentPage >= totalPages - 2) {
        pages = [
          totalPages - 4,
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        ];
      } else {
        pages = [
          currentPage - 2,
          currentPage - 1,
          currentPage,
          currentPage + 1,
          currentPage + 2,
        ];
      }
    }

    return pages;
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      // console.log("Page : ", page);
      onPageChange(page);
    }
  };

  const pagesToRender = renderPageNumbers();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          { borderColor: currentPage !== 1 ? "#c7222a" : "#AFB3C0" },
          { backgroundColor: currentPage !== 1 ? "#fff" : null },
        ]}
        onPress={() => handlePageChange(1)}
        disabled={currentPage === 1}
      >
        <Text
          style={[
            styles.buttonText,
            { color: currentPage !== 1 ? "#C7222A" : "#979CAE" },
          ]}
        >
          {"<<"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          { borderColor: currentPage !== 1 ? "#c7222a" : "#AFB3C0" },
          { backgroundColor: currentPage !== 1 ? "#fff" : null },
        ]}
        onPress={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <Text
          style={[
            styles.buttonText,
            { color: currentPage !== 1 ? "#C7222A" : "#979CAE" },
          ]}
        >
          {"<"}
        </Text>
      </TouchableOpacity>

      {pagesToRender.map((page) => (
        <TouchableOpacity
          key={page}
          style={[
            styles.pageButton,
            currentPage === page
              ? { backgroundColor: "#C7222A", borderColor: "#C7222A" }
              : { backgroundColor: "#fff", borderColor: "#fff" },
          ]}
          onPress={() => handlePageChange(page)}
        >
          <Text
            style={[
              styles.pageButtonText,
              currentPage === page && styles.activePageButtonText,
            ]}
          >
            {page}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={[
          styles.button,
          {
            borderColor: currentPage !== totalPages ? "#C7222A" : "#AFB3C0",
          },
          {
            backgroundColor: currentPage !== totalPages ? "#fff" : null,
          },
        ]}
        onPress={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <Text
          style={[
            styles.buttonText,
            { color: currentPage !== totalPages ? "#C7222A" : "#979CAE" },
          ]}
        >
          {">"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          {
            borderColor: currentPage !== totalPages ? "#c7222a" : "#AFB3C0",
          },
          {
            backgroundColor: currentPage !== totalPages ? "#fff" : null,
          },
        ]}
        onPress={() => handlePageChange(totalPages)}
        disabled={currentPage === totalPages}
      >
        <Text
          style={[
            styles.buttonText,
            { color: currentPage !== totalPages ? "#C7222A" : "#979CAE" },
          ]}
        >
          {">>"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Pagination;
